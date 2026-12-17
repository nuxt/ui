import type { Context } from '../ast'
import { configObjects, isObject, properties, property, record, renameKeys } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'root-slot'

/** The layout containers whose outermost element was `base`. */
export const ROOT_COMPONENTS = ['BlogPosts', 'Container', 'DashboardGroup', 'DashboardResizeHandle', 'FieldGroup', 'Form', 'Main', 'PageBody', 'PageColumns', 'PageGrid', 'PageList', 'PricingPlans']

/** Buttons and single-element components whose `base` is now `root`. */
const BUTTONS = ['Button', 'Toggle', 'ChatPromptSubmit', 'ContentSearchButton', 'DashboardSearchButton', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'Badge', 'Kbd', 'Link', 'Skeleton', 'ChatShimmer']

/**
 * The slot the v4 `base` of a component is now, where a plain class in its theme lands.
 * The component sections rename it in `ui` objects, `root-slot` for the layout containers and the buttons.
 */
export const BASE_SLOT: Record<string, string> = {
  ...Object.fromEntries([...ROOT_COMPONENTS, ...BUTTONS, 'EditorToolbar', 'InputTags', 'InputDate', 'InputTime', 'Input', 'Textarea', 'Checkbox', 'Switch'].map(component => [component, 'root'])),
  Select: 'trigger',
  SelectMenu: 'trigger',
  InputMenu: 'input',
  InputNumber: 'control',
  Progress: 'track',
  ProgressGroup: 'track',
  RadioGroup: 'radio',
  Toaster: 'toast',
  PinInput: 'slot',
  FileUpload: 'dropzone'
}

const RULES: Record<string, ComponentRule> = {
  ...Object.fromEntries([...ROOT_COMPONENTS, ...BUTTONS].map(component => [component, { slots: { base: 'root' } }])),
  EditorToolbar: { slots: { base: 'root', root: 'menu' } }
}

/** Layout containers, buttons and single-element components rename `base` to `root`. EditorToolbar's `root` is now `menu`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)

  // `ui.prose.<name>.slots.base`, but on `pre` and `table`
  for (const ui of configObjects(ctx)) {
    for (const [name, prose] of properties(property(ui, 'prose'))) {
      if (['pre', 'table'].includes(name) || !isObject(prose.value)) continue
      const slots = property(prose.value, 'slots')
      if (isObject(slots)) record(ctx, SECTION, renameKeys(ctx, slots, { base: 'root' }))
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
