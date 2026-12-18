import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents, migrateExposed } from '../components'

const SECTION = 'tabs'

/** `content` is `panel`, `unmount-on-hide` is `keep-mounted`, `activation-mode` is `activation`. Values are strings, reported where a number is written. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Tabs: {
      props: {
        content: { to: 'panel' },
        unmountOnHide: { to: 'keepMounted', negate: true },
        activationMode: { to: 'activation' }
      },
      templateSlots: { content: 'panel' },
      slots: { content: 'panel', trigger: 'tab', leadingIcon: 'tabIcon' }
    }
  })
  migrateExposed(ctx, SECTION, ['Tabs'], { triggersRef: { report: 'Tabs no longer exposes its triggers' } })
}

export default {
  section: SECTION,
  run
} satisfies Migration
