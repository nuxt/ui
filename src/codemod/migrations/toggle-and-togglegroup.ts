import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'toggle-and-togglegroup'

const RULES: Record<string, ComponentRule> = {
  Toggle: {
    props: {
      defaultValue: { to: 'defaultPressed' },
      name: { remove: true },
      required: { remove: true }
    }
  },
  ToggleGroup: {
    props: {
      type: { replace: { multiple: 'multiple', single: '' }, otherwise: 'where it gives `multiple`, set `multiple`. The value is always a `string[]`.' },
      rovingFocus: { remove: true },
      name: { remove: true },
      required: { remove: true }
    },
    slots: { item: 'toggle' }
  }
}

/** Toggle: `default-value` is `default-pressed`. ToggleGroup: `type="multiple"` is `multiple`, its `item` slot is `toggle`. The removed props go. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
}

export default {
  section: SECTION,
  run
} satisfies Migration
