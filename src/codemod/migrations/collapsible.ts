import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'

const SECTION = 'collapsible'

/** `content` is `panel`, `unmount-on-hide` is `keep-mounted` with the opposite value. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Collapsible: {
      props: { unmountOnHide: { to: 'keepMounted', negate: true } },
      slots: { content: 'panel' },
      templateSlots: { content: 'panel' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
