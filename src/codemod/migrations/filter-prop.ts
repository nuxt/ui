import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'filter-prop'

const FIELDS = 'search matches `label` and `keywords` now: map your data to items with `keywords`'
const SEARCHES: ComponentRule = { props: { ignoreFilter: { replace: { '': ':filter="false"' }, otherwise: 'it is `:filter="false"` now' }, filterFields: { report: FIELDS } } }

/** `ignore-filter` becomes `:filter="false"`, `filter-fields` is reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    SelectMenu: SEARCHES,
    InputMenu: SEARCHES,
    CommandPalette: { props: { ignoreFilter: SEARCHES.props!.ignoreFilter!, fuse: { report: 'Fuse is removed: search matches `label` and `keywords`, pass a function to `filter` to match otherwise' } } }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
