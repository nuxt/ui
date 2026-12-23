import type { Context } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'numberinput'

/** InputNumber is NumberInput: `format-options` is `format`, the wheel is off unless `wheel`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    InputNumber: {
      props: {
        formatOptions: { to: 'format' },
        readonly: { to: 'readOnly' },
        disableWheelChange: { to: 'wheel', negate: true },
        ...Object.fromEntries(['stepSnapping', 'allowInvalid', 'invertWheelChange', 'focusOnChange', 'as'].map(name => [name, { remove: true } satisfies PropRule]))
      },
      slots: { base: 'control' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
