import type { Context, Node } from '../ast'
import { isObject, properties, record, renameKeys, report } from '../ast'
import type { Migration } from '..'
import type { Attribute, ComponentRule } from '../components'
import { attributesOf, localeMessages, migrateComponents, moveIntoObject, valueSource, walkComponents } from '../components'

const SECTION = 'search-field'

const SEARCHES = ['CommandPalette', 'DashboardSearch', 'ContentSearch']
const INPUT_GROUP = 'the search field is a box now: `inputGroup` styles it, `input` the native input'

const RULES: Record<string, ComponentRule> = {
  SelectMenu: { props: { searchInput: { to: 'input' } }, slots: { input: 'inputGroup' }, slotReports: { input: INPUT_GROUP } },
  ...Object.fromEntries(SEARCHES.map(component => [component, { props: { trailingIcon: { remove: true }, autofocus: { remove: true } }, slots: { input: 'inputGroup' }, slotReports: { input: INPUT_GROUP } } satisfies ComponentRule])),
  DropdownMenu: { slotReports: { input: 'the search field is removed, use a Combobox for a searchable list' } },
  Listbox: {
    props: {
      filter: { remove: true, report: 'the search field is removed, use a Combobox for a searchable list' },
      autofocus: { remove: true },
      autofocusDelay: { remove: true }
    },
    slotReports: { input: 'the search field is removed, use a Combobox for a searchable list' }
  }
}

/** What `input` takes: anything else was an Input prop. */
const INPUT_KEYS = ['placeholder', 'icon', 'label', 'class']

/** Reports the Input props an `input` object holds. */
function checkInput(ctx: Context, attribute: Attribute | undefined, label: string) {
  if (!attribute || attribute.kind !== 'bind' || attribute.expression?.type === 'BooleanLiteral') return
  if (!isObject(attribute.expression)) {
    report(ctx, SECTION, attribute.prop.loc.start.offset, `\`${attribute.name === 'searchInput' ? 'search-input' : 'input'}\` on ${label} takes \`true\`, \`false\` or \`{ placeholder, icon, label, class }\`, no longer Input props`)
    return
  }
  for (const [key, property] of properties(attribute.expression)) {
    if (!INPUT_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` in the search field of ${label}: it takes \`placeholder\`, \`icon\`, \`label\` and \`class\`, no longer Input props`)
  }
}

/** The search field is `input` on Select and Command, with `placeholder` and `icon` in it. */
function run(ctx: Context) {
  const skip = new Set<Node>()
  walkComponents(ctx, (element, component) => {
    const attributes = attributesOf(element)
    const label = `${ctx.prefix}${component}`
    if (component === 'SelectMenu') {
      checkInput(ctx, attributes.find(attribute => attribute.name === 'searchInput' && attribute.kind !== 'on'), label)
      return
    }
    if (!SEARCHES.includes(component)) return
    const input = attributes.find(attribute => attribute.name === 'input' && attribute.kind !== 'on')
    checkInput(ctx, input, label)
    const moved = attributes.filter(attribute => attribute.kind !== 'on' && ['placeholder', 'icon'].includes(attribute.name))
    if (!moved.length) return
    const entries = moved.map(attribute => ({ attribute, key: attribute.name, value: valueSource(ctx, attribute) }))
    if (entries.some(entry => entry.value === undefined) || (input && !isObject(input.expression))) {
      report(ctx, SECTION, moved[0]!.prop.loc.start.offset, `\`${moved.map(attribute => attribute.name).join('` and `')}\` on ${label} move into \`input\``)
      return
    }
    moveIntoObject(ctx, element, 'input', entries as { attribute: Attribute, key: string, value: string }[])
    for (const attribute of moved) skip.add(attribute.prop)
    record(ctx, SECTION, moved.length)
  })
  migrateComponents(ctx, SECTION, RULES, skip)

  // `commandPalette.placeholder` and `selectMenu.search` are `filterPlaceholder`, the namespaces are renamed with the components
  for (const messages of localeMessages(ctx)) {
    for (const [key, entry] of properties(messages)) {
      const from = { commandPalette: 'placeholder', selectMenu: 'search' }[key]
      if (from) record(ctx, SECTION, renameKeys(ctx, entry.value, { [from]: 'filterPlaceholder' }))
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
