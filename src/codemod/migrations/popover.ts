import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'

const SECTION = 'popover'

/** `mode="hover"` is `open-on-hover`, `open-delay` is `delay`, `close:prevent` is `@dismiss-attempt`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Popover: {
      props: {
        mode: { replace: { hover: 'open-on-hover', click: '' }, otherwise: 'where it gives `hover`, set `open-on-hover`' },
        openDelay: { to: 'delay' },
        enableTouch: { remove: true }
      },
      events: { 'close:prevent': { to: 'dismissAttempt' } },
      templateSlotReports: { anchor: 'removed, use `content.anchor`' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
