import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents, migrateExposed } from '../components'

const SECTION = 'resizable'

const EVENT = 'removed, read the layout from `@layout-change`'

/** Splitter is Resizable: `keyboard-resize-by` is `step`, `@layout` is `@layout-change`, `panelsRef` is `controller`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Splitter: {
      props: {
        keyboardResizeBy: { to: 'step' },
        sizeUnit: { remove: true, report: 'removed: a number is a percentage, a string carries its unit, like `\'200px\'`' },
        hitAreaMargins: { remove: true }
      },
      events: { layout: { to: 'layoutChange' }, collapse: { report: EVENT }, expand: { report: EVENT }, resize: { report: EVENT }, dragging: { report: EVENT } }
    }
  })
  migrateExposed(ctx, SECTION, ['Splitter'], { panelsRef: { to: 'controller' } })
}

export default {
  section: SECTION,
  run
} satisfies Migration
