import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'

const SECTION = 'slider'

/** The `range` slot is `indicator`, `tooltip`, `inverted` and `as` go. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Slider: {
      props: {
        tooltip: { remove: true, report: 'removed, render a tooltip in the `#thumb` slot' },
        inverted: { remove: true },
        as: { remove: true }
      },
      slots: { range: 'indicator' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
