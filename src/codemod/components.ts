import { camelCase, kebabCase, pascalCase } from 'scule'
import type { AttributeNode, Context, DirectiveNode, ElementNode, Node, ValueMap } from './ast'
import { attributeValue, componentName, configObjects, expressionOf, isObject, mapValue, properties, property, record, renameKeys, report, stringsIn, walk, walkElements } from './ast'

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

/** Calls `enter` on every Nuxt UI component in the template, with its name without the prefix. */
export function walkComponents(ctx: Context, enter: (element: ElementNode, component: string) => void) {
  if (!ctx.template) return
  walkElements(ctx.template, (element) => {
    const component = componentName(element.tag, ctx.prefix)
    if (component) enter(element, component)
  })
}

/** The ranges of a component's tag names: `UContentToc` in `<UContentToc>` and in `</UContentToc>`. */
export function tagRanges(element: ElementNode): [number, number][] {
  const start = element.loc.start.offset + 1
  const ranges: [number, number][] = [[start, start + element.tag.length]]
  if (!element.isSelfClosing) {
    const index = element.loc.source.lastIndexOf(`</${element.tag}`)
    if (index > 0) ranges.push([element.loc.start.offset + index + 2, element.loc.start.offset + index + 2 + element.tag.length])
  }
  return ranges
}

/** The tag of a renamed component, written like `tag`: `LazyUContentToc` gives `LazyUPageToc`, `u-content-toc` gives `u-page-toc`. */
export function renamedTag(tag: string, from: string, to: string): string {
  if (tag.endsWith(from)) return tag.slice(0, -from.length) + to
  return tag.slice(0, -kebabCase(from).length) + kebabCase(to)
}

/** Renames a component's tags. */
export function renameTag(ctx: Context, element: ElementNode, from: string, to: string) {
  const tag = renamedTag(element.tag, from, to)
  for (const [start, end] of tagRanges(element)) ctx.s.overwrite(start, end, tag)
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
}

export interface ComponentRule {
  props?: Record<string, PropRule>
  /** Events, by name: `select` gives `update:modelValue`. A string reports it. */
  events?: Record<string, { to?: string, report?: string }>
  /** Theme slots renamed in `:ui`, `<UTheme :ui>` and the app config. */
  slots?: ValueMap
  /** Theme slots reported in `:ui`, `<UTheme :ui>` and the app config. */
  slotReports?: Record<string, string>
}

/**
 * Applies the rules of each component to its props and events in templates,
 * and to its slots in `:ui`, `<UTheme :ui>` and app config `ui` objects.
 */
export function migrateComponents(ctx: Context, section: string, rules: Record<string, ComponentRule>, skip = new Set<Node>()) {
  walkComponents(ctx, (element, component) => {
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
        if (event?.to) {
          renameAttribute(ctx, attribute, event.to)
          record(ctx, section)
        } else if (event?.report) {
          report(ctx, section, attribute.prop.loc.start.offset, `\`@${attribute.name}\` on ${label}: ${event.report}`)
        } else if (base === 'update' && prop && rule.props?.[prop]?.to) {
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
        report(ctx, section, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${label}: ${prop.report}`)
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
      if (prop.remove) {
        removeAttribute(ctx, attribute)
        record(ctx, section)
        continue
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
  })

  // App config and Vue plugin `ui` objects: only the entries shaped like a theme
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
