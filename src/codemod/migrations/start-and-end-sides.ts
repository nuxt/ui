import { camelCase, pascalCase } from 'scule'
import type { Context, ElementNode, Node, TemplateChildNode, ValueMap } from '../ast'
import { attributeValue, componentName, configObjects, expressionOf, isObject, mapValue, nameRange, opaqueMembers, parseExpression, properties, property, propName, record, renameKeys, report, stringsIn, walk, walkElements } from '../ast'
import type { Migration } from '..'

const SECTION = 'start-and-end-sides'

const SIDE: ValueMap = { left: 'start', right: 'end' }
const POSITION: ValueMap = {
  'top-left': 'top-start',
  'top-right': 'top-end',
  'bottom-left': 'bottom-start',
  'bottom-right': 'bottom-end'
}

/** Props that name a side, by component. They are also variants of the same name in the theme. */
const PROPS: Record<string, Record<string, ValueMap>> = {
  Chip: { position: POSITION },
  Toaster: { position: POSITION },
  Slideover: { side: SIDE },
  Drawer: { side: SIDE },
  Sidebar: { side: SIDE },
  DashboardSidebar: { side: SIDE, toggleSide: SIDE },
  ChatMessage: { side: SIDE },
  DashboardSidebarToggle: { side: SIDE },
  DashboardSidebarCollapse: { side: SIDE },
  Header: { toggleSide: SIDE },
  DashboardNavbar: { toggleSide: SIDE }
}

/** Props and variants renamed before their values are mapped. */
const RENAMED: Record<string, ValueMap> = {
  Drawer: { direction: 'side' }
}

/** Props that take an object holding a side. */
const NESTED: Record<string, Record<string, Record<string, ValueMap>>> = {
  App: { toaster: { position: POSITION } },
  ChatMessages: { user: { side: SIDE }, assistant: { side: SIDE } },
  Avatar: { chip: { position: POSITION } },
  User: { chip: { position: POSITION } },
  // The props of the Slideover or Drawer the menu opens in
  Header: { menu: { side: SIDE } },
  Sidebar: { menu: { side: SIDE } },
  DashboardSidebar: { menu: { side: SIDE } }
}

/** Keys renamed inside a nested prop: Drawer's `direction` in a `menu`. */
const NESTED_RENAMED: Record<string, ValueMap> = {
  menu: { direction: 'side' }
}

/** Components whose `v-bind` objects are too common to report when they can't be read: `<UAvatar v-bind="user.avatar" />`. */
const QUIET_SPREADS = ['Avatar', 'User']

/** Components whose `left` and `right` slots are now `start` and `end`. */
const SLOTS = ['Header', 'Footer', 'Page', 'DashboardNavbar', 'DashboardToolbar', 'FooterColumns']

/** Components whose `left` and `right` theme slots are now `start` and `end`. */
const THEME_SLOTS = [...SLOTS, 'Banner']

/** Theme variants that aren't props. */
const VARIANTS: Record<string, Record<string, ValueMap>> = {
  ContentSurround: { direction: SIDE }
}

/** Theme variants renamed with the slots they follow: Page's `left` and `right` booleans. */
const RENAMED_VARIANTS: Record<string, ValueMap> = {
  Page: SIDE
}

/** Physical utilities, which don't follow the writing direction: `right-4`, `ml-2`, `rounded-l-lg`, `text-left`. */
const PHYSICAL = /(?:^|[\s:!])-?(?:(?:left|right|[mp][lr]|scroll-[mp][lr]|border-[lr]|rounded-(?:[lr]|[tb][lr]))(?:-|\s|$)|text-(?:left|right)(?:\s|$))/

/** CSS selectors on a side or a slot that moved: `[data-side=left]`, `[data-slot=header-left]`. */
const CSS_SELECTOR = /\[data-(?:side|position|direction)=["']?(?:top-|bottom-)?(?:left|right)["']?\]|\[data-slot=["']?(?:[a-z-]+-)?(?:left|right)["']?\]/
/** The same selectors in Tailwind classes: `data-[side=left]:ms-2`, `[&_[data-slot=left]]:flex`. */
const CLASS_SELECTOR = /data-\[(?:side|position|direction)=(?:top-|bottom-)?(?:left|right)\]|data-\[slot=(?:[a-z-]+-)?(?:left|right)\]|\[data-slot=(?:[a-z-]+-)?(?:left|right)\]/

const SELECTOR_MESSAGE = 'where it targets a Nuxt UI side or slot, the value is now `start` or `end` (`header-start`). Reka UI content keeps `left` and `right`.'

function list(map: ValueMap) {
  return [...new Set(Object.values(map))].map(value => `\`${value}\``).join(', ')
}

function isKnown(component: string) {
  return !!(PROPS[component] || NESTED[component] || RENAMED[component] || THEME_SLOTS.includes(component))
}

/** Reports the spreads and computed keys of an object: they can still hold an old side or slot. */
function reportOpaque(ctx: Context, object: Node, message: string) {
  for (const member of opaqueMembers(object)) report(ctx, SECTION, member.start, message)
}

/** Reports a physical class in a theme value on a side, which now follows the writing direction. */
function checkPhysical(ctx: Context, component: string, node: Node) {
  // Name the class itself, not the whole string: `right-4`, `lg:ml-2`
  const physical = stringsIn(node).flatMap(value => value.split(/\s+/)).find(value => PHYSICAL.test(value))
  if (physical !== undefined) {
    report(ctx, SECTION, node.start, `\`${camelCase(component)}\` theme: \`${physical}\` is a physical class on a side that now follows the writing direction. Use logical ones like \`inset-e-4\` or \`ms-2\`.`)
  }
}

/**
 * Renames the `left` and `right` slots of an object to `start` and `end`. Their classes stay:
 * the slots already followed the writing direction, only their names change.
 */
function renameSlots(ctx: Context, object: Node, label: string): number {
  if (!isObject(object)) return 0
  reportOpaque(ctx, object, `${label}: the \`left\` and \`right\` slots are now \`start\` and \`end\`. Check what this member holds.`)
  return renameKeys(ctx, object, SIDE)
}

/**
 * Maps the props of an object: a `v-bind` object, `h(USlideover, { side })`,
 * `overlay.create(USlideover, { props })` or a `<UTheme :props>` entry.
 */
function mapProps(ctx: Context, component: string, object: Node, label: string) {
  record(ctx, SECTION, renameKeys(ctx, object, RENAMED[component] ?? {}))
  reportOpaque(ctx, object, `Props of ${label}: values that name a side are now \`start\` and \`end\`. Check what this member holds.`)
  for (const [key, prop] of properties(object)) {
    const name = RENAMED[component]?.[key] ?? key
    if (PROPS[component]?.[name] || NESTED[component]?.[name]) {
      mapProp(ctx, component, name, prop.value, label)
    } else if (name === 'ui' && THEME_SLOTS.includes(component)) {
      mapUi(ctx, component, prop.value, label)
    }
  }
}

/** Maps the value of one prop, reports what it can't read. */
function mapProp(ctx: Context, component: string, name: string, value: Node, label: string) {
  const nested = NESTED[component]?.[name]
  if (nested) {
    // `:chip="true"`
    if (value.type === 'BooleanLiteral') return
    if (!isObject(value)) {
      report(ctx, SECTION, value.start, `\`${name}\` on ${label}: its ${Object.keys(nested).map(key => `\`${key}\``).join(' and ')} values are now ${list(Object.values(nested)[0]!)}. Check the object this expression holds.`)
      return
    }
    reportOpaque(ctx, value, `\`${name}\` on ${label}: values that name a side are now ${list(Object.values(nested)[0]!)}. Check what this member holds.`)
    const renamed = NESTED_RENAMED[name] ?? {}
    record(ctx, SECTION, renameKeys(ctx, value, renamed))
    for (const [key, prop] of properties(value)) {
      const to = renamed[key] ?? key
      if (nested[to]) mapLiteral(ctx, prop.value, nested[to], `\`${name}.${to}\` on ${label}`)
    }
    return
  }

  const map = PROPS[component]?.[name]
  if (map) mapLiteral(ctx, value, map, `\`${name}\` on ${label}`)
}

function mapLiteral(ctx: Context, value: Node, map: ValueMap, label: string) {
  const result = mapValue(ctx, value, map)
  record(ctx, SECTION, result.count)
  if (result.dynamic) {
    report(ctx, SECTION, value.start, `${label}: values that name a side are now ${list(map)}. Check what this expression evaluates to.`)
  }
}

function mapUi(ctx: Context, component: string, value: Node, label: string) {
  if (isObject(value)) {
    record(ctx, SECTION, renameSlots(ctx, value, `\`ui\` on ${label}`))
  } else {
    report(ctx, SECTION, value.start, `\`ui\` on ${label}: the \`left\` and \`right\` keys are now \`start\` and \`end\`. Check the object this expression holds.`)
  }
}

function isThemeConfig(config: Node) {
  return ['slots', 'variants', 'defaultVariants', 'compoundVariants'].some(key => property(config, key))
}

function compoundVariants(config: Node): Node[] {
  const compounds = property(config, 'compoundVariants')
  return compounds?.type === 'ArrayExpression' ? compounds.elements.filter(isObject) : []
}

/** Rewrites one component's entry of an app config `ui` object or a `<UTheme :ui>`, reports physical classes left on a side. */
function mapTheme(ctx: Context, component: string, config: Node) {
  if (!isObject(config)) return

  const label = `\`${camelCase(component)}\` theme`

  // `<UTheme :ui="{ header: { left: '...' } }">` sets slots directly
  if (!isThemeConfig(config)) {
    if (THEME_SLOTS.includes(component)) record(ctx, SECTION, renameSlots(ctx, config, label))
    return
  }

  const variantMaps = { ...PROPS[component], ...VARIANTS[component] }
  const renamed = { ...RENAMED[component], ...RENAMED_VARIANTS[component] }
  const variantName = (key: string) => renamed[key] ?? key
  const onSide = (map: ValueMap, value: string) => value in map || Object.values(map).includes(value)

  let count = 0
  if (THEME_SLOTS.includes(component)) {
    count += renameSlots(ctx, property(config, 'slots'), label)
  }

  const variants = property(config, 'variants')
  count += renameKeys(ctx, variants, renamed)
  for (const [key, variant] of properties(variants)) {
    // Each variant value is an object of slots: `{ color: { primary: { left: '...' } } }`
    if (THEME_SLOTS.includes(component)) {
      for (const [, entry] of properties(variant.value)) count += renameSlots(ctx, entry.value, label)
    }
    const map = variantMaps[variantName(key)]
    if (!map) continue
    count += renameKeys(ctx, variant.value, map)
    for (const [value, entry] of properties(variant.value)) {
      if (onSide(map, value)) checkPhysical(ctx, component, entry.value)
    }
  }

  const defaults = property(config, 'defaultVariants')
  count += renameKeys(ctx, defaults, renamed)
  for (const [key, prop] of properties(defaults)) {
    const map = variantMaps[variantName(key)]
    if (map) mapLiteral(ctx, prop.value, map, `\`defaultVariants.${key}\` in the ${label}`)
  }

  for (const compound of compoundVariants(config)) {
    count += renameKeys(ctx, compound, renamed)
    let sided = false
    for (const [key, prop] of properties(compound)) {
      const map = variantMaps[variantName(key)]
      if (!map) continue
      sided ||= stringsIn(prop.value).some(value => onSide(map, value))
      mapLiteral(ctx, prop.value, map, `\`compoundVariants\` \`${key}\` in the ${label}`)
    }
    const classes = property(compound, 'class')
    if (THEME_SLOTS.includes(component)) {
      // A sided compound checks all its classes below, once
      count += sided ? renameKeys(ctx, classes, SIDE) : renameSlots(ctx, classes, label)
    }
    if (sided) checkPhysical(ctx, component, classes)
  }

  record(ctx, SECTION, count)
}

/** `<UTheme :props>` and `:ui`, keyed by component in camelCase. */
function byComponent(object: Node): [string, Node][] {
  return properties(object).map(([key, prop]) => [pascalCase(key), prop.value])
}

function migrateElement(ctx: Context, element: ElementNode) {
  const component = componentName(element.tag, ctx.prefix)

  for (const prop of element.props) {
    // Tailwind classes on a side or a slot that moved, on any element
    if (prop.type === 6 && prop.name === 'class' && CLASS_SELECTOR.test(prop.value?.content ?? '')) {
      report(ctx, SECTION, prop.loc.start.offset, `\`class\`: ${SELECTOR_MESSAGE}`)
    } else if (prop.type === 7) {
      const expression = expressionOf(prop)
      if (expression && stringsIn(expression).some(value => CLASS_SELECTOR.test(value))) {
        report(ctx, SECTION, prop.loc.start.offset, SELECTOR_MESSAGE)
      }
    }
  }

  if (!component) return
  const label = `${ctx.prefix}${component}`

  for (const prop of element.props) {
    // `v-bind="{ side: 'left' }"` and `v-bind="options"`
    if (prop.type === 7 && prop.name === 'bind' && !prop.arg) {
      if (!isKnown(component)) continue
      const expression = expressionOf(prop)
      if (isObject(expression)) {
        mapProps(ctx, component, expression, label)
      } else if (prop.exp && !QUIET_SPREADS.includes(component)) {
        report(ctx, SECTION, prop.loc.start.offset, `\`v-bind\` on ${label}: values that name a side are now \`start\` and \`end\`. Check the object this expression holds.`)
      }
      continue
    }

    // `#left` and `v-slot:left` on a `<template>` inside the component
    let name = propName(prop)
    if (!name) continue

    // `:direction` alone binds a variable of the same name (Vue 3.4+), keep reading it
    const shorthand = prop.type === 7 && prop.name === 'bind' && !prop.exp
    const rename = RENAMED[component]?.[name]
    if (rename) {
      const range = nameRange(prop)!
      ctx.s.overwrite(range[0], range[1], rename)
      if (shorthand) ctx.s.appendLeft(prop.loc.end.offset, `="${name}"`)
      record(ctx, SECTION)
      name = rename
    }

    if (prop.type === 6) {
      const map = PROPS[component]?.[name]
      const value = attributeValue(prop)
      const to = map && value && map[value.value]
      if (to) {
        ctx.s.overwrite(value.start, value.end, to)
        record(ctx, SECTION)
      }
      continue
    }

    const sided = PROPS[component]?.[name] || NESTED[component]?.[name] || (name === 'ui' && THEME_SLOTS.includes(component))
    const expression = expressionOf(prop)
    if (!expression) {
      // A shorthand, or an expression with HTML entities that can't be edited in place
      if (sided) report(ctx, SECTION, prop.loc.start.offset, `\`${name}\` on ${label}: values that name a side are now \`start\` and \`end\`. Check what this expression evaluates to.`)
      continue
    }

    if (PROPS[component]?.[name] || NESTED[component]?.[name]) {
      mapProp(ctx, component, name, expression, label)
    } else if (name === 'ui' && THEME_SLOTS.includes(component)) {
      mapUi(ctx, component, expression, label)
    } else if (component === 'Theme' && isObject(expression)) {
      if (name === 'props') {
        for (const [key, value] of byComponent(expression)) {
          if (isObject(value)) mapProps(ctx, key, value, `${label} \`props.${camelCase(key)}\``)
        }
      } else if (name === 'ui') {
        for (const [key, value] of byComponent(expression)) mapTheme(ctx, key, value)
      }
    }
  }

  if (SLOTS.includes(component)) {
    for (const child of element.children) {
      if (child.type !== 1 || child.tag !== 'template') continue
      for (const prop of child.props) {
        if (prop.type === 7 && prop.name === 'slot' && prop.arg?.type === 4 && prop.arg.isStatic && SIDE[prop.arg.content]) {
          ctx.s.overwrite(prop.arg.loc.start.offset, prop.arg.loc.end.offset, SIDE[prop.arg.content]!)
          record(ctx, SECTION)
        }
      }
    }
  }
}

/** `<USlideover side="left" />` in JSX and TSX. */
function migrateJSX(ctx: Context, element: Node) {
  const component = element.name.type === 'JSXIdentifier' ? componentName(element.name.name, ctx.prefix) : undefined
  if (!component || !isKnown(component)) return
  const label = `${ctx.prefix}${component}`

  for (const attribute of element.attributes) {
    if (attribute.type === 'JSXSpreadAttribute') {
      if (isObject(attribute.argument)) {
        mapProps(ctx, component, attribute.argument, label)
      } else {
        report(ctx, SECTION, attribute.start, `Spread props on ${label}: values that name a side are now \`start\` and \`end\`. Check the object this expression holds.`)
      }
      continue
    }
    if (attribute.name.type !== 'JSXIdentifier') continue

    let name = camelCase(attribute.name.name)
    const rename = RENAMED[component]?.[name]
    if (rename) {
      ctx.s.overwrite(attribute.name.start, attribute.name.end, rename)
      record(ctx, SECTION)
      name = rename
    }

    const value = attribute.value?.type === 'JSXExpressionContainer' ? attribute.value.expression : attribute.value
    if (!value || value.type === 'JSXEmptyExpression') continue
    if (PROPS[component]?.[name] || NESTED[component]?.[name]) {
      mapProp(ctx, component, name, value, label)
    } else if (name === 'ui' && THEME_SLOTS.includes(component)) {
      mapUi(ctx, component, value, label)
    }
  }
}

type ResizableSource = 'nuxt-ui' | 'own' | undefined

/**
 * Where each `useResizable` binding comes from, with the range it's visible in:
 * imported from Nuxt UI, the project's own (imported from elsewhere, declared
 * or a parameter), or none for an auto-import.
 */
function resizableBindings(ctx: Context): { start: number, end: number, source: ResizableSource }[] {
  const bindings: { start: number, end: number, source: ResizableSource }[] = []
  const visit = (node: Node, scope: Node) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach(child => visit(child, scope))
    if (typeof node.type !== 'string') return
    const named = (id: Node) => id?.type === 'Identifier' && id.name === 'useResizable'
    if (node.type === 'ImportDeclaration' && node.specifiers.some((specifier: Node) => specifier.local.name === 'useResizable')) {
      bindings.push({ start: scope.start, end: scope.end, source: /^(?:@nuxt\/ui(?:\/|$)|#imports$)/.test(node.source.value) ? 'nuxt-ui' : 'own' })
    } else if ((node.type === 'FunctionDeclaration' && named(node.id)) || (node.type === 'VariableDeclarator' && named(node.id))) {
      bindings.push({ start: scope.start, end: scope.end, source: 'own' })
    }
    const isFunction = /Function|ArrowFunction|ObjectMethod|ClassMethod/.test(node.type)
    if (isFunction && node.params?.some((param: Node) => named(param) || named(param.left))) {
      bindings.push({ start: node.start, end: node.end, source: 'own' })
    }
    const inner = node.type === 'BlockStatement' || node.type === 'Program' || isFunction ? node : scope
    for (const key of Object.keys(node)) {
      if (!['loc', 'start', 'end', 'extra', 'leadingComments', 'trailingComments', 'innerComments'].includes(key)) visit(node[key], inner)
    }
  }
  for (const script of ctx.scripts) visit(script, script)
  return bindings
}

/** Where a namespace import comes from: `ui` in `ui.useResizable()` after `import * as ui from '...'`. Undefined for any other object. */
function namespaceSource(ctx: Context, object: Node): ResizableSource {
  if (object?.type !== 'Identifier') return
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ImportDeclaration') continue
      if (statement.specifiers.some((specifier: Node) => specifier.type === 'ImportNamespaceSpecifier' && specifier.local.name === object.name)) {
        return /^(?:@nuxt\/ui(?:\/|$)|#imports$)/.test(statement.source.value) ? 'nuxt-ui' : 'own'
      }
    }
  }
}

/** The binding a call at `offset` reads: the innermost one around it. */
function resizableSource(bindings: { start: number, end: number, source: ResizableSource }[], offset: number): ResizableSource {
  let best: { start: number, end: number, source: ResizableSource } | undefined
  for (const binding of bindings) {
    if (binding.start <= offset && offset < binding.end && (!best || binding.end - binding.start < best.end - best.start)) best = binding
  }
  return best?.source
}

/** Side props on `<component :is>`, which may render a Nuxt UI component the codemod can't name: `<component :is="drawer" direction="right">`. */
function reportDynamic(ctx: Context, element: ElementNode) {
  if (element.tag !== 'component') return
  for (const prop of element.props) {
    const name = propName(prop)
    if (!name || !['side', 'direction', 'position', 'toggleSide'].includes(name)) continue
    // Drawer's `direction` is renamed whatever its value
    if (name === 'direction') {
      report(ctx, SECTION, prop.loc.start.offset, 'If this renders a Nuxt UI Drawer, `direction` is now `side`, with `start` and `end` for `left` and `right`. `handle` now defaults to `false` and `inset` to `true`, add `handle :inset="false"` for the v4 look.')
      continue
    }
    // A static value or a constant string without a side is fine, an expression may hold one
    const expression = prop.type === 7 ? expressionOf(prop) : undefined
    const constant = prop.type === 6 ? prop.value?.content ?? '' : constantString(expression)
    if (constant !== undefined && !/left|right/.test(constant)) continue
    report(ctx, SECTION, prop.loc.start.offset, 'If this renders a Nuxt UI Slideover, Chip, Toaster or Sidebar, sides are now `start` and `end`.')
  }
}

/** The value of a string literal or a template literal without `${}`, `undefined` for anything else. */
function constantString(node: Node | undefined): string | undefined {
  if (node?.type === 'StringLiteral') return node.value
  if (node?.type === 'TemplateLiteral' && !node.expressions.length) return node.quasis.map((quasi: Node) => quasi.value.cooked).join('')
}

/** The name a slot's `ui` prop is bound to: `ui` in `#toggle="{ ui }"` or `{ 'ui': ui }`, `classes` in `#toggle="{ ui: classes }"`. */
function slotUiName(prop: Node): string | undefined {
  const source = prop.exp?.content
  if (prop.type !== 7 || prop.name !== 'slot' || typeof source !== 'string' || !source.trim()) return
  const fn = parseExpression(`(${source}) => 0`, 0)
  // `#toggle="{ ui } = {}"` defaults the whole parameter
  const param = fn?.type === 'ArrowFunctionExpression' ? fn.params[0] : undefined
  const pattern = param?.type === 'AssignmentPattern' ? param.left : param
  if (pattern?.type !== 'ObjectPattern') return
  for (const property of pattern.properties) {
    if (property.type !== 'ObjectProperty' || property.computed) continue
    const key = property.key.type === 'Identifier' ? property.key.name : property.key.value
    if (key !== 'ui') continue
    const value = property.value.type === 'AssignmentPattern' ? property.value.left : property.value
    return value.type === 'Identifier' ? value.name : undefined
  }
}

/** The expressions under a template node. */
function expressionsIn(node: TemplateChildNode, out: Node[] = []): Node[] {
  if (node.type === 1) {
    for (const prop of node.props) {
      const expression = prop.type === 7 && prop.name !== 'slot' ? expressionOf(prop) : undefined
      if (expression) out.push(expression)
    }
  } else if (node.type === 5 && node.content.type === 4 && node.content.loc.source === node.content.content) {
    const expression = parseExpression(node.content.content, node.content.loc.start.offset)
    if (expression) out.push(expression)
  }
  if ('children' in node && Array.isArray(node.children)) {
    for (const child of node.children as TemplateChildNode[]) expressionsIn(child, out)
  }
  return out
}

/** `ui.toggle({ toggleSide: 'right' })` in the slot of a component whose `ui` it binds: `<UHeader><template #toggle="{ ui }">`. */
function migrateSlotCalls(ctx: Context, element: ElementNode) {
  const component = componentName(element.tag, ctx.prefix)
  if (!component || !PROPS[component]) return
  const variants = PROPS[component]!
  const slots = [element, ...element.children.filter((child): child is ElementNode => child.type === 1 && child.tag === 'template')]
  for (const slot of slots) {
    for (const prop of slot.props) {
      const name = slotUiName(prop)
      if (!name) continue
      for (const expression of slot.children.flatMap(child => expressionsIn(child))) {
        walk(expression, (node) => {
          if (node.type !== 'CallExpression' || node.callee.type !== 'MemberExpression' || node.callee.object.type !== 'Identifier' || node.callee.object.name !== name) return
          const [options] = node.arguments
          if (!isObject(options)) return
          for (const [key, entry] of properties(options)) {
            const map = variants[key]
            if (map) mapLiteral(ctx, entry.value, map, `\`${key}\` in \`${name}.${node.callee.property?.name}()\``)
          }
        })
      }
    }
  }
}

/** `h(USlideover, { side })`, `overlay.create(USlideover, { props: { side } })`, `useResizable(id, { side })` and JSX. */
function migrateScript(ctx: Context, script: Node) {
  let bindings: ReturnType<typeof resizableBindings> | undefined
  walk(script, (node) => {
    if (node.type === 'JSXOpeningElement') return migrateJSX(ctx, node)
    if (node.type !== 'CallExpression') return
    const [first, second] = node.arguments
    const callee = node.callee
    const name = callee.type === 'Identifier' ? callee.name : callee.property?.name

    if (name === 'useResizable') {
      // One imported from elsewhere or declared here is the project's own: leave it
      const own = callee.type === 'Identifier' ? resizableSource(bindings ??= resizableBindings(ctx), node.start) : namespaceSource(ctx, callee.object)
      if (!second || own === 'own') return
      // Nuxt UI's takes a string key first. Auto-imported with another key, or called on an object, it may be the project's own
      if (own !== 'nuxt-ui' && (callee.type !== 'Identifier' || (first?.type !== 'StringLiteral' && first?.type !== 'TemplateLiteral'))) {
        const side = isObject(second) ? property(second, 'side') : undefined
        if (!side || stringsIn(side).some(value => value in SIDE)) {
          report(ctx, SECTION, node.start, 'If this is Nuxt UI\'s `useResizable`, a `side` of `left` or `right` is now `start` or `end`.')
        }
        return
      }
      if (!isObject(second)) {
        report(ctx, SECTION, second.start, '`useResizable` options: a `side` of `left` or `right` is now `start` or `end`. Check what this expression holds.')
        return
      }
      reportOpaque(ctx, second, '`useResizable` options: a `side` of `left` or `right` is now `start` or `end`. Check what this member holds.')
      const side = property(second, 'side')
      if (side) mapLiteral(ctx, side, SIDE, '`side` on `useResizable`')
      return
    }

    if (first?.type !== 'Identifier' || !isObject(second)) return
    const component = componentName(first.name, ctx.prefix)
    if (!component || !isKnown(component)) return
    const label = `${ctx.prefix}${component}`
    if (name === 'h') {
      mapProps(ctx, component, second, label)
    } else {
      const props = property(second, 'props')
      if (isObject(props)) mapProps(ctx, component, props, label)
    }
  })
}

function migrateStyle(ctx: Context, content: string, offset: number) {
  let index = 0
  for (const line of content.split('\n')) {
    const match = line.match(CSS_SELECTOR)
    if (match) {
      report(ctx, SECTION, offset + index + line.indexOf(match[0]), `\`${line.trim().replace(/\s*\{.*$/, '')}\`: ${SELECTOR_MESSAGE}`)
    }
    index += line.length + 1
  }
}

export default {
  section: SECTION,

  note: 'In RTL, Chip, Toaster, Slideover and Drawer now show on the other side. Check the ones the codemod changed.',

  run(ctx) {
    if (ctx.template) {
      walkElements(ctx.template, element => migrateElement(ctx, element))
    }
    for (const script of ctx.scripts) {
      migrateScript(ctx, script)
    }
    if (ctx.template) {
      walkElements(ctx.template, element => migrateSlotCalls(ctx, element))
      walkElements(ctx.template, element => reportDynamic(ctx, element))
    }
    // A `ui` object in a script can feed `<UTheme v-bind>`, which takes slots directly
    let usesTheme = false
    if (ctx.template) {
      walkElements(ctx.template, (element) => {
        usesTheme ||= componentName(element.tag, ctx.prefix) === 'Theme'
      })
    }
    for (const ui of configObjects(ctx)) {
      // A `ui` object in a script is only a theme when its entries are: `{ header: { slots } }`.
      // A store or a locale named `ui` can hold `{ header: { left } }` too
      for (const [component, config] of byComponent(ui)) {
        if (isThemeConfig(config) || (usesTheme && THEME_SLOTS.includes(component))) {
          mapTheme(ctx, component, config)
        } else if (THEME_SLOTS.includes(component) && ['left', 'right'].some(slot => property(config, slot))) {
          // `{ ui: { header: { left } } }` bound to a `<UTheme>` in another file
          report(ctx, SECTION, config.start, `If this sets ${ctx.prefix}${component} slots, \`left\` and \`right\` are now \`start\` and \`end\`.`)
        }
      }
    }
    for (const { content, offset } of ctx.styles) {
      migrateStyle(ctx, content, offset)
    }
  }
} satisfies Migration
