import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'

const SECTION = 'pagination'

/** Pagination props, slots and theme slots. `item` now styles the `li`, so the v4 `item` is renamed `link`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Pagination: {
      props: {
        itemsPerPage: { to: 'pageSize' },
        siblingCount: { to: 'siblings' },
        showEdges: { replace: { '': '', ':true': '', ':false': ':boundaries="0"' }, otherwise: 'it is `boundaries` now, a number that defaults to `1`' },
        to: { report: 'it is `get-href` now, which returns a string: `page => router.resolve({ query: { page } }).href`' },
        as: { remove: true }
      },
      templateSlots: { prev: 'previous', item: 'link' },
      slots: { prev: 'previous', item: 'link' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
