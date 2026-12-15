import type { Context } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'drawer-built-on-reka-ui'

const REMOVED = ['nested', 'shouldScaleBackground', 'setBackgroundColorOnScale', 'closeThreshold', 'scrollLockTimeout', 'fixed', 'noBodyStyles', 'handleOnly', 'preventScrollRestoration']
const EVENTS = 'removed, use `update:open`, `after:enter` or `after:leave`.'

/** Drawer props and events that changed with Reka UI. `direction` is renamed by `start-and-end-sides`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Drawer: {
      props: {
        activeSnapPoint: { to: 'snapPoint' },
        ...Object.fromEntries(REMOVED.map(name => [name, { remove: true } satisfies PropRule]))
      },
      events: { drag: { report: EVENTS }, release: { report: EVENTS }, close: { report: EVENTS }, animationEnd: { report: EVENTS } }
    }
  })
}

export default {
  section: SECTION,
  run,
  note: 'Drawer `handle` now defaults to `false` and `inset` to `true`. Set `handle :inset="false"` to keep the v4 look, and drop `data-vaul-drawer-wrapper` from your app root.'
} satisfies Migration
