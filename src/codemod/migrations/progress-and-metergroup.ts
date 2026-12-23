import type { Context, Node } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { migrateComponents, walkComponents } from '../components'

const SECTION = 'progress-and-metergroup'

/** Progress takes `value`, not `v-model`. Its slots and MeterGroup's follow the parts. */
function run(ctx: Context) {
  // `v-model` falls through and shows an indeterminate bar
  const done = new Set<Node>()
  walkComponents(ctx, (element, component) => {
    if (component !== 'Progress') return
    for (const prop of element.props) {
      if (prop.type === 7 && prop.name === 'model' && !prop.arg && prop.exp) {
        ctx.s.overwrite(prop.loc.start.offset, prop.exp.loc.start.offset - 1, ':value=')
        record(ctx, SECTION)
        done.add(prop)
      }
    }
  })
  migrateComponents(ctx, SECTION, {
    Progress: {
      props: { getValueText: { to: 'getValueLabel' }, modelValue: { to: 'value' } },
      events: { 'update:max': { report: 'removed' } },
      templateSlots: { status: 'value' },
      slots: { base: 'track', status: 'value' }
    },
    ProgressGroup: {
      slots: { base: 'track', segment: 'meter', indicator: 'meter' }
    }
  }, done)
}

export default {
  section: SECTION,
  run
} satisfies Migration
