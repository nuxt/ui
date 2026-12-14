import { camelCase, pascalCase } from 'scule'
import type { AST } from 'vue-metamorph'
import type { Migration } from '../types'
import type { Node, ValueMap } from '../utils'
import { componentName, isObject, mapValue, properties, property, propName, renameKeys, renameProp, stringsIn } from '../utils'
import { configObjects } from '../config'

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
  ChatMessages: { user: { side: SIDE }, assistant: { side: SIDE } }
}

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
const SIDE_SELECTOR = /\[data-(?:side|position|direction)=["']?(?:top-|bottom-)?(?:left|right)["']?\]/
const SLOT_SELECTOR = /\[data-slot=["']?(?:[a-z-]+-)?(?:left|right)["']?\]/
/** The same selectors in Tailwind classes: `data-[side=left]:ms-2`, `[&_[data-slot=left]]:flex`. */
const CLASS_SELECTOR = /data-\[(?:side|position|direction)=(?:top-|bottom-)?(?:left|right)\]|data-\[slot=(?:[a-z-]+-)?(?:left|right)\]|\[data-slot=(?:[a-z-]+-)?(?:left|right)\]/

const REPORT_SELECTOR = 'where it targets a Nuxt UI side or slot, the value is now `start` or `end` (`header-start`). Reka UI content keeps `left` and `right`.'

function list(map: ValueMap) {
  return [...new Set(Object.values(map))].map(value => `\`${value}\``).join(', ')
}

type Report = (node: Node, message: string) => void

interface Visit {
  count: number
  report: Report
  prefix: string
}

/**
 * Maps the props of an object: a `v-bind` object, `h(USlideover, { side })`,
 * `overlay.create(USlideover, { props })` or a `<UTheme :props>` entry.
 */
function mapProps(component: string, object: Node, visit: Visit, label: string) {
  visit.count += renameKeys(object, RENAMED[component] ?? {})
  for (const [key, prop] of properties(object)) {
    const map = PROPS[component]?.[key] ?? NESTED[component]?.[key]
    if (map) {
      mapProp(component, key, prop.value, visit, prop, label)
    } else if (key === 'ui' && THEME_SLOTS.includes(component)) {
      mapUi(component, prop.value, visit, prop, label)
    }
  }
}

/** Maps the value of one prop, reports what it can't read. */
function mapProp(component: string, name: string, value: Node, visit: Visit, at: Node, label: string) {
  const nested = NESTED[component]?.[name]
  if (nested) {
    if (!isObject(value)) {
      visit.report(at, `\`${name}\` on ${label}: its ${Object.keys(nested).map(key => `\`${key}\``).join(' and ')} values are now ${list(Object.values(nested)[0]!)}. Check the object this expression holds.`)
      return
    }
    for (const [key, map] of Object.entries(nested)) {
      const inner = property(value, key)
      if (inner) {
        const result = mapValue(inner, map)
        visit.count += result.count
        if (result.dynamic) visit.report(at, `\`${name}.${key}\` on ${label}: values that name a side are now ${list(map)}. Check what this expression evaluates to.`)
      }
    }
    return
  }

  const map = PROPS[component]?.[name]
  if (!map) return
  const result = mapValue(value, map)
  visit.count += result.count
  if (result.dynamic) {
    visit.report(at, `\`${name}\` on ${label}: values that name a side are now ${list(map)}. Check what this expression evaluates to.`)
  }
}

function mapUi(component: string, value: Node, visit: Visit, at: Node, label: string) {
  if (isObject(value)) {
    visit.count += renameKeys(value, SIDE)
  } else {
    visit.report(at, `\`ui\` on ${label}: the \`left\` and \`right\` keys are now \`start\` and \`end\`. Check the object this expression holds.`)
  }
}

/** Rewrites one component's entry of an app config `ui` object or a `<UTheme :ui>`. */
function mapTheme(component: string, config: Node): number {
  if (!isObject(config)) return 0

  // `<UTheme :ui="{ header: { left: '...' } }">` sets slots directly
  if (!isThemeConfig(config)) {
    return THEME_SLOTS.includes(component) ? renameKeys(config, SIDE) : 0
  }

  let count = 0
  const variantMaps = { ...PROPS[component], ...VARIANTS[component] }
  const renamed = { ...RENAMED[component], ...RENAMED_VARIANTS[component] }

  if (THEME_SLOTS.includes(component)) {
    count += renameKeys(property(config, 'slots'), SIDE)
  }

  const variants = property(config, 'variants')
  count += renameKeys(variants, renamed)
  for (const [key, variant] of properties(variants)) {
    if (variantMaps[key]) count += renameKeys(variant.value, variantMaps[key])
  }

  const defaults = property(config, 'defaultVariants')
  count += renameKeys(defaults, renamed)
  for (const [key, prop] of properties(defaults)) {
    if (variantMaps[key]) count += mapValue(prop.value, variantMaps[key]).count
  }

  for (const compound of compoundVariants(config)) {
    count += renameKeys(compound, renamed)
    for (const [key, prop] of properties(compound)) {
      if (variantMaps[key]) count += mapValue(prop.value, variantMaps[key]).count
    }
    if (THEME_SLOTS.includes(component)) {
      count += renameKeys(property(compound, 'class'), SIDE)
    }
  }

  return count
}

function isThemeConfig(config: Node) {
  return ['slots', 'variants', 'defaultVariants', 'compoundVariants'].some(key => property(config, key))
}

function compoundVariants(config: Node): Node[] {
  const compounds = property(config, 'compoundVariants')
  return compounds?.type === 'ArrayExpression' ? compounds.elements.filter(isObject) : []
}

/**
 * Reports physical classes left on a side the theme now names `start` or `end`:
 * `position: { 'top-end': { base: 'right-4' } }` stays on the right in RTL.
 */
function reportPhysical(component: string, config: Node, report: Report) {
  if (!isObject(config) || !isThemeConfig(config)) return
  const variantMaps = { ...PROPS[component], ...VARIANTS[component] }
  const sides = (map: ValueMap) => new Set(Object.values(map))
  const check = (node: Node) => {
    const physical = stringsIn(node).find(value => PHYSICAL.test(value))
    if (physical !== undefined) {
      report(node, `\`${camelCase(component)}\` theme: \`${physical}\` is a physical class on a side that now follows the writing direction. Use logical ones like \`inset-e-4\` or \`ms-2\`.`)
    }
  }

  for (const [key, variant] of properties(property(config, 'variants'))) {
    const map = variantMaps[key]
    if (!map) continue
    for (const [value, entry] of properties(variant.value)) {
      if (sides(map).has(value)) check(entry.value)
    }
  }

  for (const compound of compoundVariants(config)) {
    const onSide = properties(compound).some(([key, prop]) => {
      const map = variantMaps[key]
      return map && stringsIn(prop.value).some(value => sides(map).has(value))
    })
    if (onSide) check(property(compound, 'class'))
  }
}

/** `<UTheme :props>` and `:ui`, keyed by component in camelCase. */
function byComponent(object: Node): [string, Node][] {
  return properties(object).map(([key, prop]) => [pascalCase(key), prop.value])
}

function isSideSlot(element: AST.VElement): AST.VIdentifier | undefined {
  if (element.rawName !== 'template') return
  for (const attribute of element.startTag.attributes) {
    if (attribute.directive && attribute.key.name.name === 'slot' && attribute.key.argument?.type === 'VIdentifier' && SIDE[attribute.key.argument.name]) {
      return attribute.key.argument
    }
  }
}

function isKnown(component: string) {
  return !!(PROPS[component] || NESTED[component] || RENAMED[component] || THEME_SLOTS.includes(component))
}

/** Walks the template. The codemod and the manual migration share it: the manual one runs on the codemod's output, so only what it couldn't map is left to report. */
function visitTemplate(sfcAST: AST.VDocumentFragment, traverse: (node: AST.Node, visitor: { enterNode: (node: AST.Node) => void }) => void, visit: Visit) {
  traverse(sfcAST, {
    enterNode(node) {
      if (node.type !== 'VElement') return
      const component = componentName(node, visit.prefix)
      if (!component) return
      const label = `${visit.prefix}${component}`

      for (const attribute of node.startTag.attributes) {
        // `v-bind="{ side: 'left' }"` and `v-bind="options"`
        if (attribute.directive && attribute.key.name.name === 'bind' && !attribute.key.argument && isKnown(component)) {
          const expression = attribute.value?.expression
          if (isObject(expression)) {
            mapProps(component, expression, visit, label)
          } else if (expression) {
            visit.report(attribute, `\`v-bind\` on ${label}: values that name a side are now \`start\` and \`end\`. Check the object this expression holds.`)
          }
          continue
        }

        let name = propName(attribute)
        if (!name) continue

        const rename = RENAMED[component]?.[name]
        if (rename) {
          renameProp(attribute, rename)
          name = rename
          visit.count++
        }

        if (!attribute.directive) {
          const map = PROPS[component]?.[name]
          const to = map && attribute.value && map[attribute.value.value]
          if (to) {
            attribute.value!.value = to
            visit.count++
          }
          continue
        }

        const expression = attribute.value?.expression
        if (!expression) continue

        if (PROPS[component]?.[name] || NESTED[component]?.[name]) {
          mapProp(component, name, expression, visit, attribute, label)
        } else if (name === 'ui' && THEME_SLOTS.includes(component)) {
          mapUi(component, expression, visit, attribute, label)
        } else if (component === 'Theme' && isObject(expression)) {
          if (name === 'props') {
            for (const [key, value] of byComponent(expression)) {
              if (isObject(value)) mapProps(key, value, visit, `${label} \`props.${camelCase(key)}\``)
            }
          } else if (name === 'ui') {
            for (const [key, value] of byComponent(expression)) visit.count += mapTheme(key, value)
          }
        }
      }

      if (SLOTS.includes(component)) {
        for (const child of node.children) {
          if (child.type !== 'VElement') continue
          const slot = isSideSlot(child)
          if (slot) {
            slot.name = SIDE[slot.name]!
            slot.rawName = slot.name
            visit.count++
          }
        }
      }
    }
  })
}

/** `h(USlideover, { side })`, `overlay.create(USlideover, { props: { side } })` and `useResizable(id, { side })`. */
function visitScript(ast: Node, traverse: (node: Node, visitor: Record<string, (path: Node) => unknown>) => void, visit: Visit) {
  traverse(ast, {
    visitCallExpression(this: { traverse: (path: Node) => void }, path: Node) {
      const [first, second] = path.node.arguments
      const callee = path.node.callee
      const name = callee.type === 'Identifier' ? callee.name : callee.property?.name

      if (name === 'useResizable') {
        const side = isObject(second) && property(second, 'side')
        if (side) mapProp('Sidebar', 'side', side, visit, side, '`useResizable`')
      } else if (first?.type === 'Identifier' && isObject(second)) {
        const component = componentName({ rawName: first.name } as AST.VElement, visit.prefix)
        if (component && isKnown(component)) {
          const label = `${visit.prefix}${component}`
          if (name === 'h') {
            mapProps(component, second, visit, label)
          } else {
            const props = property(second, 'props')
            if (isObject(props)) mapProps(component, props, visit, label)
          }
        }
      }
      this.traverse(path)
    }
  })
}

export default {
  section: 'start-and-end-sides',

  note: 'In RTL, Chip, Toaster, Slideover and Drawer now show on the other side. Check the ones the codemod changed.',

  codemod: {
    type: 'codemod',
    name: 'start-and-end-sides',
    transform({ sfcAST, scriptASTs, utils: { traverseTemplateAST, traverseScriptAST }, opts }) {
      const visit: Visit = { count: 0, report: () => {}, prefix: (opts.prefix as string | undefined) ?? 'U' }

      if (sfcAST) {
        visitTemplate(sfcAST, traverseTemplateAST, visit)
      }

      for (const ast of scriptASTs) {
        visitScript(ast, traverseScriptAST, visit)
        for (const ui of configObjects(ast, traverseScriptAST)) {
          for (const [component, config] of byComponent(ui)) visit.count += mapTheme(component, config)
        }
      }

      return visit.count
    }
  },

  manual: {
    type: 'manual',
    name: 'start-and-end-sides',
    find({ sfcAST, scriptASTs, styleASTs, report, utils: { traverseTemplateAST, traverseScriptAST }, opts }) {
      const visit: Visit = { count: 0, report, prefix: (opts.prefix as string | undefined) ?? 'U' }

      if (sfcAST) {
        visitTemplate(sfcAST, traverseTemplateAST, visit)

        // Tailwind classes on a side or a slot that moved, on any element
        traverseTemplateAST(sfcAST, {
          enterNode(node: Node) {
            if (node.type === 'VAttribute' && !node.directive && node.key.name === 'class' && CLASS_SELECTOR.test(node.value?.value ?? '')) {
              report(node, `\`class\`: ${REPORT_SELECTOR}`)
            } else if (node.type === 'VExpressionContainer' && stringsIn(node.expression).some(value => CLASS_SELECTOR.test(value))) {
              report(node, REPORT_SELECTOR)
            }
          }
        })
      }

      for (const ast of scriptASTs) {
        visitScript(ast, traverseScriptAST, visit)
        for (const ui of configObjects(ast, traverseScriptAST)) {
          for (const [component, config] of byComponent(ui)) reportPhysical(component, config, report)
        }
      }

      for (const root of styleASTs) {
        root.walkRules((rule) => {
          if (SIDE_SELECTOR.test(rule.selector) || SLOT_SELECTOR.test(rule.selector)) {
            report(rule, `\`${rule.selector}\`: ${REPORT_SELECTOR}`)
          }
        })
      }
    }
  }
} satisfies Migration
