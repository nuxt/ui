import { camelCase, kebabCase, pascalCase } from 'scule'
import type { AttributeNode, Context, DirectiveNode, ElementNode, Node, ValueMap } from './ast'
import { attributeValue, componentName, configObjects, expressionOf, isObject, mapValue, properties, property, record, renameKeys, report, stringsIn, walk, walkElements } from './ast'
import { appendProperties } from './config'

/** An attribute of a component, read the same whether static, bound, a `v-model` or a listener. */
export interface Attribute {
  /** The prop or event, camelCased: `searchInput`, `update:modelValue`. */
  name: string
  kind: 'static' | 'bind' | 'model' | 'on'
  prop: AttributeNode | DirectiveNode
  /** The range of the name as written: `search-input` in `:search-input="x"`. */
  range: [number, number]
  /** The static value. */
  value?: { value: string, start: number, end: number }
  /** The bound expression. */
  expression?: Node
}

export function attributesOf(element: ElementNode): Attribute[] {
  const out: Attribute[] = []
  for (const prop of element.props) {
    if (prop.type === 6) {
      out.push({ name: camelCase(prop.name), kind: 'static', prop, range: [prop.nameLoc.start.offset, prop.nameLoc.end.offset], value: attributeValue(prop) })
    } else if (prop.arg?.type === 4 && prop.arg.isStatic && ['bind', 'model', 'on'].includes(prop.name)) {
      const raw = prop.arg.content
      const name = prop.name === 'on' ? raw.split(':').map(part => camelCase(part)).join(':') : camelCase(raw)
      out.push({ name, kind: prop.name as Attribute['kind'], prop, range: [prop.arg.loc.start.offset, prop.arg.loc.end.offset], expression: expressionOf(prop) })
    } else if (prop.name === 'model' && !prop.arg) {
      // A plain `v-model` is `modelValue`, its range is `v-model`
      const start = prop.loc.start.offset
      out.push({ name: 'modelValue', kind: 'model', prop, range: [start, start + 'v-model'.length], expression: expressionOf(prop) })
    }
  }
  return out
}

/** Writes `to` in the case `from` was written in: `search-input` gives `filter`, `activeSnapPoint` gives `snapPoint`. */
export function sameCase(from: string, to: string): string {
  // A single lowercase word, like `select`, reads as kebab-case: templates write `update:model-value`
  if (from.includes('-') || from === from.toLowerCase()) return to.split(':').map(part => kebabCase(part)).join(':')
  return to
}

/** Whether every value an expression can give is written in it: `'sm'`, `big ? 'xl' : 'md'`. */
function literal(node: Node): boolean {
  if (node.type === 'StringLiteral') return true
  if (node.type === 'TemplateLiteral') return !node.expressions.length
  if (node.type === 'ConditionalExpression') return literal(node.consequent) && literal(node.alternate)
  if (node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression' || node.type === 'ParenthesizedExpression') return literal(node.expression)
  return false
}

/** Renames an attribute, keeping its case. A shorthand `:start-index` keeps reading its variable: `:default-value="startIndex"`. */
export function renameAttribute(ctx: Context, attribute: Attribute, to: string) {
  const written = ctx.code.slice(...attribute.range)
  // A plain `v-model` gets its argument: `v-model:value`
  if (attribute.kind === 'model' && !(attribute.prop as DirectiveNode).arg) {
    ctx.s.overwrite(attribute.range[0], attribute.range[1], `v-model:${kebabCase(to)}`)
    return
  }
  ctx.s.overwrite(attribute.range[0], attribute.range[1], sameCase(written, to))
  // After the modifiers: `:start-index.camel` gives `:default-value.camel="startIndex"`
  if (attribute.kind === 'bind' && !(attribute.prop as DirectiveNode).exp) ctx.s.appendLeft(attribute.prop.loc.end.offset, `="${camelCase(written)}"`)
}

/** The quote an attribute's value is written in. */
export function quoteOf(attribute: Attribute): '"' | '\'' {
  // The delimiter right after the name's `=`, never a quote inside the expression
  return /^[^\s=]+\s*=\s*'/.test(attribute.prop.loc.source) ? '\'' : '"'
}

/** Writes JavaScript inside an attribute value delimited by `quote`: the quote becomes an entity, which the template decodes. */
export function inAttribute(code: string, quote: '"' | '\''): string {
  return code.replace(quote === '"' ? /"/g : /'/g, quote === '"' ? '&quot;' : '&#39;')
}

/** Where an attribute starts, the space before it included. */
export function attributeStart(ctx: Context, attribute: Attribute): number {
  let start = attribute.prop.loc.start.offset
  while (/\s/.test(ctx.code[start - 1] ?? '')) start--
  return start
}

const dedents = new WeakMap<Context, { from: number, to: number, step: number }[]>()

/** Notes that the lines between `from` and `to` lose `step` characters of indent, for text written there with its own indent. */
export function markDedent(ctx: Context, from: number, to: number, step: number) {
  if (!dedents.has(ctx)) dedents.set(ctx, [])
  dedents.get(ctx)!.push({ from, to, step })
}

/** An indent written at `offset`, less what the lines around it lose. */
export function dedented(ctx: Context, offset: number, indent: string): string {
  const step = (dedents.get(ctx) ?? []).filter(range => range.from <= offset && offset <= range.to).reduce((sum, range) => sum + range.step, 0)
  return indent.slice(Math.min(step, indent.length))
}

/**
 * Adds attributes after the last one of an element, each on its own line when the element has one attribute per line.
 * Written with `appendRight`, so they stay when a later migration removes or rewrites the attribute before them.
 */
export function addAttributes(ctx: Context, element: ElementNode, attributes: string[]) {
  if (!attributes.length) return
  const last = element.props[element.props.length - 1]
  if (!last) {
    ctx.s.appendRight(element.loc.start.offset + 1 + element.tag.length, ` ${attributes.join(' ')}`)
    return
  }
  const start = last.loc.start.offset
  const lineStart = ctx.code.lastIndexOf('\n', start - 1) + 1
  const indent = ctx.code.slice(lineStart, start)
  const own = lineStart > element.loc.start.offset && /^[ \t]+$/.test(indent)
  ctx.s.appendRight(last.loc.end.offset, own ? attributes.map(attribute => `\n${dedented(ctx, start, indent)}${attribute}`).join('') : ` ${attributes.join(' ')}`)
}

/** Removes an attribute and the space before it. Text written at `attributeStart` with `appendLeft` stays. */
export function removeAttribute(ctx: Context, attribute: Attribute) {
  ctx.s.remove(attributeStart(ctx, attribute), attribute.prop.loc.end.offset)
}

/** The source of an attribute's value as a JavaScript expression: `'x'` for `foo="x"`, `true` for `foo`. */
export function valueSource(ctx: Context, attribute: Attribute): string | undefined {
  if (attribute.kind === 'static') {
    if (!attribute.value) return 'true'
    // The decoded value, as a JavaScript string: an `&` that reads as an entity stays one
    const value = attribute.value.value.replace(/\\/g, '\\\\').replace(/'/g, '\\\'').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/&(?=#?\w+;)/g, '&amp;')
    return `'${value}'`
  }
  if (attribute.expression) return ctx.code.slice(attribute.expression.start, attribute.expression.end)
}

/** A component file: `@nuxt/ui/components/Modal.vue`. The v4 content components lived under `content/`, left out of the first group. */
export const COMPONENT_FILE = /^((?:@nuxt\/ui|#ui)\/(?:runtime\/)?components\/)(?:content\/)?([A-Za-z]+)(\.vue)$/

const fileImports = new WeakMap<Context, Map<string, string>>()

/** The components a file imports from their file, by local name: `Modal` for `import Modal from '@nuxt/ui/components/Modal.vue'`. */
export function fileComponents(ctx: Context): Map<string, string> {
  let out = fileImports.get(ctx)
  if (out) return out
  out = new Map()
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ImportDeclaration' || statement.importKind === 'type' || typeof statement.source.value !== 'string') continue
      const file = COMPONENT_FILE.exec(statement.source.value)
      const specifier = statement.specifiers.find((specifier: Node) => specifier.type === 'ImportDefaultSpecifier')
      if (file && specifier) out.set(specifier.local.name, file[2]!)
    }
  }
  fileImports.set(ctx, out)
  return out
}

/** The local name a tag reads when it's a component imported from its file: `Modal` for `<Modal>` and `<select-menu>` for `SelectMenu`. */
function fileTag(ctx: Context, tag: string): string | undefined {
  const imported = fileComponents(ctx)
  if (imported.has(tag)) return tag
  if (tag.includes('-') && imported.has(pascalCase(tag))) return pascalCase(tag)
}

/** The Nuxt UI component a tag or an identifier names, without the prefix: `<UModal>`, `<u-modal>`, or `<Modal>` imported from its file. */
export function componentOf(ctx: Context, tag: string): string | undefined {
  const local = fileTag(ctx, tag)
  if (local) return fileComponents(ctx).get(local)
  return componentName(tag, ctx.prefix)
}

/** Calls `enter` on every Nuxt UI component in the template, with its name without the prefix. */
export function walkComponents(ctx: Context, enter: (element: ElementNode, component: string) => void) {
  if (!ctx.template) return
  walkElements(ctx.template, (element) => {
    const component = componentOf(ctx, element.tag)
    if (component) enter(element, component)
  })
}

export interface PropRule {
  /** The new name. A `v-model:` and an `update:` listener follow it. */
  to?: string
  /** New values, for static values and string literals. */
  values?: ValueMap
  /** Removed, its value goes with it. */
  remove?: boolean
  /** Reported wherever it's set. */
  report?: string
  /** Values reported where they're written. */
  reportValues?: Record<string, string>
  /** Renamed to `to` with the opposite value: `:unmount-on-hide="false"` gives `keep-mounted`, `unmount-on-hide` goes. */
  negate?: boolean
  /**
   * Values written as other attributes, `''` removes it: `multiple: 'mode="multiple"'` for `type="multiple"`,
   * `''` for the bare attribute, `':false'` for `:x="false"`.
   */
  replace?: Record<string, string>
  /** Keys renamed in an object literal value: `{ left: 'start' }`. */
  keys?: ValueMap
  /** Runs on an object literal value, like `migrateEstimate` on `virtualize`. */
  object?: (ctx: Context, section: string, label: string, object: Node) => void
  /** Reported where `negate` or `replace` can't apply: a bound value, or a value `replace` doesn't list. */
  otherwise?: string
  /** Reported where the value is bound to something other than a literal: `:virtualize="options"`. */
  bound?: string
}

/** Whether a bound value is written as literals: `{ overscan: 2 }`, `big ? { overscan: 2 } : false`. */
function written(node: Node): boolean {
  if (node?.type === 'ConditionalExpression') return written(node.consequent) && written(node.alternate)
  return ['ObjectExpression', 'ArrayExpression', 'BooleanLiteral', 'NumericLiteral', 'StringLiteral'].includes(node?.type)
}

export interface ComponentRule {
  props?: Record<string, PropRule>
  /** Events, by name: `select` gives `update:modelValue`. `report` reports it, renamed or not. */
  events?: Record<string, { to?: string, report?: string }>
  /** Theme slots renamed in `:ui`, `<UTheme :ui>` and the app config. */
  slots?: ValueMap
  /** Theme slots reported in `:ui`, `<UTheme :ui>` and the app config. */
  slotReports?: Record<string, string>
  /** Template slots renamed: `<template #content>` gives `<template #panel>`. */
  templateSlots?: ValueMap
  /** Template slots reported. */
  templateSlotReports?: Record<string, string>
}

export interface MigrateComponentsOptions {
  /** The elements to migrate, `<UTheme>` included, all by default. */
  only?: (element: ElementNode, component: string) => boolean
  /** Whether app config `ui` objects are migrated too, by default. */
  config?: boolean
}

/**
 * Applies the rules of each component to its props and events in templates,
 * and to its slots in `:ui`, `<UTheme :ui>` and app config `ui` objects.
 */
export function migrateComponents(ctx: Context, section: string, rules: Record<string, ComponentRule>, skip = new Set<Node>(), options: MigrateComponentsOptions = {}) {
  walkComponents(ctx, (element, component) => {
    if (options.only && !options.only(element, component)) return
    if (component === 'Theme') {
      const ui = attributesOf(element).find(attribute => attribute.name === 'ui' && attribute.kind === 'bind')
      for (const [name, config] of properties(ui?.expression)) {
        const rule = rules[pascalCase(name)]
        if (rule) mapSlots(ctx, section, pascalCase(name), config.value, rule, false)
      }
      return
    }
    const rule = rules[component]
    if (!rule) return
    const label = `${ctx.prefix}${component}`

    for (const attribute of attributesOf(element)) {
      if (skip.has(attribute.prop)) continue
      if (attribute.kind === 'on') {
        const [base, prop] = attribute.name.split(':')
        const event = rule.events?.[attribute.name]
        if (event?.report) {
          report(ctx, section, attribute.prop.loc.start.offset, `\`@${attribute.name}\` on ${label}: ${event.report}`)
        }
        if (event?.to) {
          renameAttribute(ctx, attribute, event.to)
          record(ctx, section)
        } else if (!event?.report && base === 'update' && prop && rule.props?.[prop]?.to) {
          renameAttribute(ctx, attribute, `update:${rule.props[prop].to}`)
          record(ctx, section)
        }
        continue
      }

      if (attribute.name === 'ui' && attribute.kind === 'bind' && (rule.slots || rule.slotReports)) {
        if (isObject(attribute.expression)) mapSlots(ctx, section, component, attribute.expression, rule, true)
        continue
      }

      const prop = rule.props?.[attribute.name]
      if (!prop) continue
      if (prop.report) {
        const shown = attribute.kind === 'model' && !(attribute.prop as DirectiveNode).arg ? 'v-model' : attribute.name
        report(ctx, section, attribute.prop.loc.start.offset, `\`${shown}\` on ${label}: ${prop.report}`)
      }
      if (prop.bound && attribute.kind === 'bind' && !written(attribute.expression)) {
        report(ctx, section, attribute.prop.loc.start.offset, `\`:${attribute.name}\` on ${label} is bound: ${prop.bound}`)
      }
      if (prop.reportValues) {
        const values = attribute.value ? [attribute.value.value] : attribute.expression ? stringsIn(attribute.expression) : []
        // A shorthand `:size` or a value the codemod can't parse can give any size too
        if (attribute.kind === 'bind' && !(attribute.expression && literal(attribute.expression))) {
          const listed = Object.keys(prop.reportValues).map(value => `\`${value}\``)
          report(ctx, section, attribute.prop.loc.start.offset, `\`:${attribute.name}\` on ${label} is bound: where it gives ${listed.length > 1 ? `${listed.slice(0, -1).join(', ')} or ${listed.at(-1)}` : listed[0]}, see the guide`)
        }
        for (const value of values) {
          const message = prop.reportValues[value]
          if (message) report(ctx, section, attribute.prop.loc.start.offset, `\`${attribute.name}="${value}"\` on ${label}: ${message}`)
        }
      }
      if (prop.negate) {
        negateAttribute(ctx, section, attribute, prop, label)
        continue
      }
      if (prop.replace) {
        const key = attribute.kind === 'static' ? attribute.value?.value ?? '' : attribute.expression?.type === 'BooleanLiteral' ? `:${attribute.expression.value}` : undefined
        const to = key === undefined ? undefined : prop.replace[key]
        if (to === undefined) {
          if (prop.otherwise) report(ctx, section, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${label}: ${prop.otherwise}`)
        } else if (to) {
          ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, to)
          record(ctx, section)
        } else {
          removeAttribute(ctx, attribute)
          record(ctx, section)
        }
        continue
      }
      if (prop.remove) {
        removeAttribute(ctx, attribute)
        record(ctx, section)
        continue
      }
      if (prop.keys && isObject(attribute.expression)) {
        record(ctx, section, renameKeys(ctx, attribute.expression, prop.keys))
      }
      if (prop.object && isObject(attribute.expression)) {
        prop.object(ctx, section, label, attribute.expression)
      }
      if (prop.values) {
        if (attribute.kind === 'static' && attribute.value && prop.values[attribute.value.value]) {
          ctx.s.overwrite(attribute.value.start, attribute.value.end, prop.values[attribute.value.value]!)
          record(ctx, section)
        } else if (attribute.expression) {
          record(ctx, section, mapValue(ctx, attribute.expression, prop.values).count)
        }
      }
      if (prop.to) {
        renameAttribute(ctx, attribute, prop.to)
        record(ctx, section)
      }
    }

    if (rule.templateSlots || rule.templateSlotReports) {
      for (const slot of templateSlots(element)) {
        const message = rule.templateSlotReports?.[slot.name]
        if (message) report(ctx, section, slot.prop.loc.start.offset, `\`#${slot.name}\` in ${label}: ${message}`)
        const to = rule.templateSlots?.[slot.name]
        if (to) {
          ctx.s.overwrite(slot.range[0], slot.range[1], to)
          record(ctx, section)
        }
      }
    }
  })

  // App config and Vue plugin `ui` objects: only the entries shaped like a theme
  if (options.config === false) return
  for (const ui of configObjects(ctx)) {
    for (const [name, config] of properties(ui)) {
      const component = pascalCase(name)
      const rule = rules[component]
      if (rule && isObject(config.value) && ['slots', 'variants', 'compoundVariants'].some(key => property(config.value, key))) {
        mapTheme(ctx, section, component, config.value, rule)
      }
    }
  }
}

/** Renames and reports the slots of a `ui` object: `{ input: '...' }`. */
function mapSlots(ctx: Context, section: string, component: string, object: Node, rule: ComponentRule, prop: boolean) {
  if (!isObject(object)) return
  const where = prop ? `\`ui\` on ${ctx.prefix}${component}` : `\`${camelCase(component)}\` theme`
  for (const [key, entry] of properties(object)) {
    const message = rule.slotReports?.[key]
    if (message) report(ctx, section, entry.start, `\`${key}\` in ${where}: ${message}`)
  }
  if (rule.slots) {
    record(ctx, section, renameKeys(ctx, object, rule.slots, (entry, key, to) => {
      report(ctx, section, entry.start, `\`${key}\` in ${where}: \`${to}\` is already set, merge \`${key}\` into it if it's the v4 \`${key}\``)
    }))
  }
}

/** Renames the slots of a theme: `slots`, the slot objects of `variants` and `compoundVariants` classes. */
function mapTheme(ctx: Context, section: string, component: string, config: Node, rule: ComponentRule) {
  mapSlots(ctx, section, component, property(config, 'slots'), rule, false)
  for (const [, variant] of properties(property(config, 'variants'))) {
    for (const [, value] of properties(variant.value)) mapSlots(ctx, section, component, value.value, rule, false)
  }
  const compounds = property(config, 'compoundVariants')
  for (const compound of compounds?.type === 'ArrayExpression' ? compounds.elements : []) {
    mapSlots(ctx, section, component, property(compound, 'class'), rule, false)
  }
}

/** The `messages` of the `defineLocale({ messages })` and `extendLocale(locale, { messages })` calls of a file. */
export function localeMessages(ctx: Context): Node[] {
  const out: Node[] = []
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type === 'CallExpression' && node.callee.type === 'Identifier' && ['defineLocale', 'extendLocale'].includes(node.callee.name)) {
        const messages = property(node.arguments[node.callee.name === 'extendLocale' ? 1 : 0], 'messages')
        if (isObject(messages)) out.push(messages)
      }
    })
  }
  return out
}

/** Writes a renamed boolean with the opposite value: `:unmount-on-hide="false"` gives `keep-mounted`. */
function negateAttribute(ctx: Context, section: string, attribute: Attribute, prop: PropRule, label: string) {
  const expression = attribute.expression
  const value = attribute.kind === 'static' ? (attribute.value ? undefined : true) : expression?.type === 'BooleanLiteral' ? expression.value : undefined
  if (value === true) {
    // The new default
    removeAttribute(ctx, attribute)
  } else if (value === false) {
    ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, sameCase(ctx.code.slice(...attribute.range), prop.to!))
  } else if (attribute.kind === 'bind' && expression) {
    const source = ctx.code.slice(expression.start, expression.end)
    const negated = /^[\w$.?]+$/.test(source) ? `!${source}` : `!(${source})`
    ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, `:${sameCase(ctx.code.slice(...attribute.range), prop.to!)}="${negated}"`)
  } else {
    if (prop.otherwise) report(ctx, section, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${label}: ${prop.otherwise}`)
    return
  }
  record(ctx, section)
}

/** The `<template #name>` children of a component, with the range of the name. Dynamic names are left out. */
export function templateSlots(element: ElementNode): { name: string, prop: DirectiveNode, range: [number, number], template: ElementNode }[] {
  const out: { name: string, prop: DirectiveNode, range: [number, number], template: ElementNode }[] = []
  for (const child of element.children) {
    if (child.type !== 1 || child.tag !== 'template') continue
    for (const prop of child.props) {
      if (prop.type === 7 && prop.name === 'slot' && prop.arg?.type === 4 && prop.arg.isStatic) {
        out.push({ name: prop.arg.content, prop, range: [prop.arg.loc.start.offset, prop.arg.loc.end.offset], template: child })
      }
    }
  }
  return out
}

/** The ranges of a component's tag names: `UModal` in `<UModal>` and in `</UModal>`. */
export function tagRanges(element: ElementNode): [number, number][] {
  const start = element.loc.start.offset + 1
  const ranges: [number, number][] = [[start, start + element.tag.length]]
  if (!element.isSelfClosing) {
    const index = element.loc.source.lastIndexOf(`</${element.tag}`)
    if (index > 0) ranges.push([element.loc.start.offset + index + 2, element.loc.start.offset + index + 2 + element.tag.length])
  }
  return ranges
}

/** The tag of a renamed component, written like `tag`: `LazyUModal` gives `LazyUDialog`, `u-modal` gives `u-dialog`. */
export function renamedTag(tag: string, from: string, to: string): string {
  if (tag.endsWith(from)) return tag.slice(0, -from.length) + to
  return tag.slice(0, -kebabCase(from).length) + kebabCase(to)
}

/**
 * Renames a component's tags. A tag that reads a component imported from its file is left, and false returned:
 * its import is renamed instead, `import Modal from '@nuxt/ui/components/Dialog.vue'`.
 */
export function renameTag(ctx: Context, element: ElementNode, from: string, to: string): boolean {
  if (fileTag(ctx, element.tag)) return false
  const tag = renamedTag(element.tag, from, to)
  for (const [start, end] of tagRanges(element)) ctx.s.overwrite(start, end, tag)
  return true
}

/**
 * Moves attributes into an object prop: `reference` into `:content="{ anchor }"`.
 * Merges into an object literal already set, or writes the prop in place of the first attribute.
 * Returns false, and changes nothing, when the prop is set to something else.
 */
export function moveIntoObject(ctx: Context, element: ElementNode, target: string, entries: { attribute: Attribute, key: string, value: string }[]): boolean {
  if (!entries.length) return true
  const attributes = attributesOf(element)
  const existing = attributes.find(attribute => attribute.kind !== 'on' && attribute.name === target)
  const text = entries.map(({ key, value }) => `${key}: ${value}`).join(', ')
  if (!existing) {
    const [first, ...rest] = entries
    const written = ctx.code.slice(...first!.attribute.range)
    ctx.s.overwrite(first!.attribute.prop.loc.start.offset, first!.attribute.prop.loc.end.offset, `:${sameCase(written, target)}="${inAttribute(`{ ${text} }`, '"')}"`)
    for (const { attribute } of rest) removeAttribute(ctx, attribute)
    return true
  }
  if (!isObject(existing.expression)) return false
  // Written once every migration ran, after what they removed from it
  appendProperties(ctx, existing.expression, entries.map(({ key, value }) => inAttribute(`${key}: ${value}`, quoteOf(existing))))
  for (const { attribute } of entries) removeAttribute(ctx, attribute)
  return true
}

/** The name of the template ref an expression reads: `select` in `select.value`, `$refs.select` and `this.$refs.select`. */
function refOf(node: Node, declared: Map<string, string>): string | undefined {
  if ((node?.type !== 'MemberExpression' && node?.type !== 'OptionalMemberExpression') || node.computed || node.property.type !== 'Identifier') return
  const object = node.object
  if (node.property.name === 'value' && object.type === 'Identifier') return declared.get(object.name) ?? object.name
  const refs = object.type === 'Identifier' ? object : (object.type === 'MemberExpression' || object.type === 'OptionalMemberExpression') && object.object.type === 'ThisExpression' && !object.computed ? object.property : undefined
  if (refs?.type === 'Identifier' && refs.name === '$refs') return node.property.name
}

/**
 * Renames members a component exposes, `carousel.value?.viewportRef`, or reports them.
 * Only where they read a template ref of one of `components`: a ref on another element is left,
 * and a member the codemod can't trace to a ref is reported, not renamed.
 */
export function migrateExposed(ctx: Context, section: string, components: string[], members: Record<string, { to?: string, report?: string }>) {
  // Template refs, by name: whether they're on one of `components`
  const refs = new Map<string, boolean>()
  if (ctx.template) {
    walkElements(ctx.template, (element) => {
      for (const prop of element.props) {
        const name = prop.type === 6 && prop.name === 'ref' ? prop.value?.content : prop.type === 7 && prop.name === 'bind' && prop.arg?.type === 4 && prop.arg.content === 'ref' && prop.exp?.type === 4 && /^[\w$]+$/.test(prop.exp.content.trim()) ? prop.exp.content.trim() : undefined
        if (!name) continue
        const component = componentOf(ctx, element.tag)
        refs.set(name, refs.get(name) || (!!component && components.includes(component)))
      }
    })
  }
  // `const select = useTemplateRef('menu')` reads the ref `menu`
  const declared = new Map<string, string>()
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'VariableDeclarator' || node.id.type !== 'Identifier' || node.init?.type !== 'CallExpression') return
      const { callee, arguments: args } = node.init
      if (callee.type === 'Identifier' && callee.name === 'useTemplateRef' && args[0]?.type === 'StringLiteral') declared.set(node.id.name, args[0].value)
    })
  }
  const labels = components.map(component => `${ctx.prefix}${component}`)
  const owners = labels.length > 1 ? `${labels.slice(0, -1).join(', ')} or ${labels.at(-1)}` : labels[0]
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if ((node.type !== 'MemberExpression' && node.type !== 'OptionalMemberExpression') || node.computed || node.property.type !== 'Identifier') return
      const member = members[node.property.name]
      if (!member) return
      const ref = refOf(node.object, declared)
      const owned = ref === undefined ? undefined : refs.get(ref)
      // A ref on another element
      if (owned === false) return
      const change = member.to ? `it is \`${member.to}\` now` : member.report
      if (owned === undefined) {
        report(ctx, section, node.property.start, `\`${node.property.name}\`: where it reads a ${owners}, ${change}`)
      } else if (member.to) {
        ctx.s.overwrite(node.property.start, node.property.end, member.to)
        record(ctx, section)
      } else {
        report(ctx, section, node.property.start, `\`${node.property.name}\`: ${member.report}`)
      }
    })
  }
}
