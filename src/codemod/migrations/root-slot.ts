import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'root-slot'

/** The layout containers whose outermost element was `base`. */
export const ROOT_COMPONENTS = ['BlogPosts', 'Container', 'DashboardGroup', 'DashboardResizeHandle', 'FieldGroup', 'Form', 'Main', 'PageBody', 'PageColumns', 'PageGrid', 'PageList', 'PricingPlans']

const RULES: Record<string, ComponentRule> = {
  ...Object.fromEntries(ROOT_COMPONENTS.map(component => [component, { slots: { base: 'root' } }])),
  EditorToolbar: { slots: { base: 'root', root: 'menu' } }
}

/** Layout containers rename `base` to `root`. EditorToolbar's `root` is now `menu`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
}

export default {
  section: SECTION,
  run
} satisfies Migration
