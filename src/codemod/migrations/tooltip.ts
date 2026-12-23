import type { Context } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { migrateComponents, walkComponents } from '../components'

const SECTION = 'tooltip'

/** `delay-duration` is `delay`, `disable-closing-trigger` is `:close-on-press="false"`, the Reka UI options go. */
function run(ctx: Context) {
  walkComponents(ctx, (_, component) => {
    if (component === 'Tooltip') ctx.notes.add(SECTION)
  })
  migrateComponents(ctx, SECTION, {
    Tooltip: {
      props: {
        delayDuration: { to: 'delay' },
        disableClosingTrigger: { replace: { '': ':close-on-press="false"', ':true': ':close-on-press="false"', ':false': '' }, otherwise: 'it is `:close-on-press="false"` now' },
        ...Object.fromEntries(['disableHoverableContent', 'ignoreNonKeyboardFocus', 'skipDelayDuration'].map(name => [name, { remove: true } satisfies PropRule]))
      }
    }
  })
}

export default {
  section: SECTION,
  run,
  note: 'Tooltips open on the `top` side, they opened on the `bottom`: pass `:content="{ side: \'bottom\' }"` to keep the old side.'
} satisfies Migration
