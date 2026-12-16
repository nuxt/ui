import type { Context, Node } from '../ast'
import { isObject, properties, record, renameKeys, report } from '../ast'
import type { Migration } from '..'
import type { Attribute, ComponentRule } from '../components'
import { attributesOf, inAttribute, localeMessages, migrateComponents, quoteOf, removeAttribute, valueSource, walkComponents } from '../components'

const SECTION = 'filter-prop'

const SEARCHES = ['CommandPalette', 'DashboardSearch', 'ContentSearch']

const RULES: Record<string, ComponentRule> = {
  SelectMenu: { props: { searchInput: { to: 'filter' } }, slots: { input: 'filter' } },
  ...Object.fromEntries(SEARCHES.map(component => [component, { props: { input: { to: 'filter' } }, slots: { input: 'filter' } }])),
  DropdownMenu: { slots: { input: 'filter' } },
  Listbox: { slots: { input: 'filter' } }
}

/** Props that move into `filter`. */
const MOVED: Record<string, string[]> = {
  ...Object.fromEntries(SEARCHES.map(component => [component, ['placeholder', 'icon', 'trailingIcon', 'autofocus']])),
  Listbox: ['autofocus', 'autofocusDelay']
}

/** The locale keys of the filter placeholder, by component. */
const LOCALE: Record<string, string> = { commandPalette: 'placeholder', selectMenu: 'search', listbox: 'search', dropdownMenu: 'search' }

/** Moves `placeholder`, `icon`, `trailing-icon` and `autofocus` into `filter`. Returns the attribute it rewrote whole. */
function moveIntoFilter(ctx: Context, component: string, attributes: Attribute[]): Node | undefined {
  const moved = attributes.filter(attribute => attribute.kind !== 'on' && MOVED[component]!.includes(attribute.name))
  if (!moved.length) return
  const label = `${ctx.prefix}${component}`
  const entries: string[] = []
  for (const attribute of moved) {
    const value = valueSource(ctx, attribute)
    if (value === undefined) {
      report(ctx, SECTION, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${label} moves into \`filter\``)
      return
    }
    entries.push(`${attribute.name}: ${value}`)
  }

  const filter = attributes.find(attribute => attribute.kind !== 'on' && ['filter', 'input'].includes(attribute.name))
  let rewritten: Node | undefined
  if (!filter && component === 'Listbox') {
    // Without `filter`, v4 rendered no input: an object would turn one on
    for (const attribute of moved) removeAttribute(ctx, attribute)
    record(ctx, SECTION, moved.length)
    return
  } else if (!filter) {
    // In place of the first, so the attributes keep their lines
    const [first, ...rest] = moved
    ctx.s.overwrite(first!.prop.loc.start.offset, first!.prop.loc.end.offset, `:filter="${inAttribute(`{ ${entries.join(', ')} }`, '"')}"`)
    for (const attribute of rest) removeAttribute(ctx, attribute)
    record(ctx, SECTION, moved.length)
    return first!.prop
  } else if (isObject(filter.expression)) {
    const object = filter.expression
    const last = object.properties[object.properties.length - 1]
    const quote = quoteOf(filter)
    if (last) ctx.s.appendLeft(last.end, inAttribute(`, ${entries.join(', ')}`, quote))
    else ctx.s.overwrite(object.start, object.end, inAttribute(`{ ${entries.join(', ')} }`, quote))
  } else if (filter.kind === 'static' && !filter.value) {
    // `<UListbox filter autofocus>`
    ctx.s.overwrite(filter.prop.loc.start.offset, filter.prop.loc.end.offset, `:filter="${inAttribute(`{ ${entries.join(', ')} }`, '"')}"`)
    rewritten = filter.prop
  } else {
    report(ctx, SECTION, filter.prop.loc.start.offset, `\`${moved.map(attribute => attribute.name).join('`, `')}\` on ${label} move into \`filter\``)
    return
  }
  for (const attribute of moved) removeAttribute(ctx, attribute)
  record(ctx, SECTION, moved.length)
  return rewritten
}

/** The filter input prop is `filter` everywhere, and its theme slot and locale key follow. */
function run(ctx: Context) {
  const skip = new Set<Node>()
  walkComponents(ctx, (element, component) => {
    if (MOVED[component]) {
      const rewritten = moveIntoFilter(ctx, component, attributesOf(element))
      if (rewritten) skip.add(rewritten)
    }
  })
  migrateComponents(ctx, SECTION, RULES, skip)

  for (const messages of localeMessages(ctx)) {
    for (const [key, entry] of properties(messages)) {
      const from = LOCALE[key]
      if (from) record(ctx, SECTION, renameKeys(ctx, entry.value, { [from]: 'filterPlaceholder' }))
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
