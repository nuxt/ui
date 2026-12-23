import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents, migrateExposed } from '../components'
import { VIRTUALIZE } from '../virtualize'

const SECTION = 'select'

const BY = 'the value is the item\'s `value` now: keep objects as the `value` of the items, `{ label: user.name, value: user }`, and compare them with `item-to-value`, which returns their id as a string'
const RESET = 'removed, bind `query` to keep or clear the text yourself'

const SELECT: ComponentRule = {
  props: {
    by: { report: BY },
    virtualize: VIRTUALIZE,
    resetSearchTermOnBlur: { remove: true, report: RESET },
    resetSearchTermOnSelect: { remove: true, report: RESET },
    highlightOnHover: { remove: true }
  },
  events: { clear: { report: 'removed, `@value-change` gives the `clear-press` reason' } },
  slots: { base: 'trigger', placeholder: 'value', viewport: 'list', label: 'groupLabel', itemLabel: 'itemText', itemLeadingIcon: 'itemIcon', itemTrailingIcon: 'itemIndicator', trailingClear: 'clear' },
  slotReports: { placeholder: 'it is `value` now, style the placeholder with `data-placeholder:`' }
}

/** SelectMenu merges into Select: `search-term` is `query`, `by` is reported, the theme slots follow the parts. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Select: SELECT,
    SelectMenu: {
      ...SELECT,
      props: {
        ...SELECT.props,
        searchTerm: { to: 'query' },
        autocomplete: { to: 'autoComplete' },
        createItem: { report: 'it moves to Combobox: use a Combobox with `create` for this field' }
      },
      templateSlotReports: { 'create-item-label': 'removed with `create-item`' }
    }
  })
  migrateExposed(ctx, SECTION, ['Select', 'SelectMenu'], { viewportRef: { to: 'listRef' } })
}

export default {
  section: SECTION,
  run
} satisfies Migration
