import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'dialog'

export const COMPLETE = 'it is `@open-change-complete` now, which gets the open state: `open => !open && reset()`'

/** The overlay props and events of a Dialog, shared with the Drawer. */
export const OVERLAY: ComponentRule = {
  props: { overlay: { to: 'backdrop' } },
  events: { 'close:prevent': { to: 'dismissAttempt' }, 'after:enter': { report: COMPLETE }, 'after:leave': { report: COMPLETE } },
  slots: { overlay: 'backdrop' }
}

/** Modal is Dialog: `overlay` is `backdrop`, `close:prevent` is `@dismiss-attempt`. `unmount-on-hide` is migrated with the popups. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, { Modal: OVERLAY })
}

export default {
  section: SECTION,
  run
} satisfies Migration
