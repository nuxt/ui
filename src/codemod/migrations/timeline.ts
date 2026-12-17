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
  walkComponents(ctx, (element, component) => {
    if (component !== 'Timeline') return
    for (const prop of element.props) {
      if (prop.type === 7 && prop.name === 'model' && !prop.arg) report(ctx, SECTION, prop.loc.start.offset, `\`v-model\` on ${ctx.prefix}Timeline: ${STATUS}`)
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
