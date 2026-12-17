import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'
import { isAutocomplete } from './renamed-components'
import { migrateEstimate } from '../virtualize'

const SECTION = 'autocomplete'

const REMOVED = ['openOnClick', 'multiple', 'createItem', 'by', 'selectedIcon', 'deleteIcon', 'as']

const RULES: Record<string, ComponentRule> = {
  InputMenu: {
    props: {
      searchTerm: { report: 'the text is the value now: bind it with `v-model` and drop `search-term`' },
      virtualize: { object: migrateEstimate },
      ...Object.fromEntries(REMOVED.map(name => [name, { remove: true }]))
    },
    slots: { base: 'input', trailing: 'trigger', trailingClear: 'clear', viewport: 'list', label: 'groupLabel', itemLabel: 'itemText', itemLeadingIcon: 'itemIcon' }
  }
}

/** An InputMenu with `mode="autocomplete"`, which `merged-and-removed-components` makes an Autocomplete: its props and theme slots. */
function run(ctx: Context) {
  // The app config `inputMenu` is the Combobox one
  migrateComponents(ctx, SECTION, RULES, undefined, { only: (element, component) => component === 'InputMenu' && isAutocomplete(element), config: false })
}

export default {
  section: SECTION,
  run
} satisfies Migration
