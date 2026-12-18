import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'checkbox-checkboxgroup-radiogroup-and-switch'

const VALUES = 'removed: the model is a boolean now, map it yourself'

const RULES: Record<string, ComponentRule> = {
  Checkbox: {
    props: {
      defaultValue: { replace: { ':true': 'default-checked', ':false': '' }, otherwise: 'it is `default-checked` now, a boolean' },
      trueValue: { report: VALUES },
      falseValue: { report: VALUES }
    },
    slots: { root: 'field', base: 'root' }
  },
  Switch: {
    props: {
      defaultValue: { replace: { ':true': 'default-checked', ':false': '' }, otherwise: 'it is `default-checked` now, a boolean' },
      trueValue: { report: VALUES },
      falseValue: { report: VALUES },
      loading: { remove: true },
      loadingIcon: { remove: true }
    },
    slots: { root: 'field', base: 'root' }
  },
  CheckboxGroup: { props: { max: { remove: true }, loop: { remove: true } }, slots: { base: 'checkbox' } },
  RadioGroup: { slots: { base: 'radio' } }
}

/** Checkbox and Switch slots move to the control, `:default-value="true"` is `default-checked`, the removed props go. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
}

export default {
  section: SECTION,
  run
} satisfies Migration
