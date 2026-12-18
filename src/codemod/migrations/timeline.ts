import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import { migrateComponents, walkComponents } from '../components'

const SECTION = 'timeline'

const STATUS = 'removed: each item takes a `status`, `complete`, `current` or `upcoming`'

/** Timeline slots are renamed, the active item is an item `status`, reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Timeline: {
      props: { defaultValue: { report: STATUS }, modelValue: { report: STATUS }, reverse: { report: STATUS } },
      events: { select: { report: 'removed' } },
      templateSlots: { indicator: 'marker', date: 'time' },
      slots: { indicator: 'marker', separator: 'connector', date: 'time' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
