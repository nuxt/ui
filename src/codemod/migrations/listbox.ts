import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'
import { migrateEstimate } from '../virtualize'

const SECTION = 'listbox'

/** Listbox props and theme slots. Its search field is removed by `search-field`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Listbox: {
      props: {
        selectionBehavior: { replace: { replace: 'activation="automatic"', toggle: '' }, otherwise: 'removed: with `multiple`, `replace` is `activation="automatic"`' },
        virtualize: { object: migrateEstimate },
        filterFields: { remove: true },
        ignoreFilter: { remove: true },
        highlightOnHover: { remove: true },
        as: { remove: true }
      },
      events: { entryFocus: { report: 'removed' }, leave: { report: 'removed' } },
      slots: { content: 'root', label: 'groupLabel', itemLeadingIcon: 'itemIcon', itemTrailingIcon: 'itemIndicator' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
