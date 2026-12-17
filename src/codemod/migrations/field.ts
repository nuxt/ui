import type { Context, ElementNode } from '../ast'
import { componentName, record, report } from '../ast'
import type { Migration } from '..'
import { addAttributes, attributesOf, migrateComponents, removeAttribute, walkComponents } from '../components'
import { importedName, importsFrom } from '../imports'

const SECTION = 'field'

/** The v4 controls a FormField can hold. */
const CONTROLS = ['Input', 'Textarea', 'Select', 'SelectMenu', 'InputMenu', 'InputNumber', 'InputTags', 'InputDate', 'InputTime', 'PinInput', 'Checkbox', 'CheckboxGroup', 'RadioGroup', 'Switch', 'Slider', 'ColorPicker', 'FileUpload']

/** `required` moves from FormField to its control, where the field holds one Nuxt UI control alone. Elsewhere it is reported. */
function run(ctx: Context) {
  const moved = new Set<unknown>()
  walkComponents(ctx, (element, component) => {
    if (component !== 'FormField') return
    // The root is a `flex-col` now: a field laid out as a row with `flex` keeps it with `flex-row`
    const layout = attributesOf(element).find(attribute => attribute.name === 'class' && attribute.kind === 'static')
    const tokens = layout?.value?.value.split(/\s+/) ?? []
    if (layout?.value && tokens.includes('flex') && !tokens.some(token => /^(?:flex-(?:col|row)(?:-reverse)?|grid)$/.test(token))) {
      ctx.s.appendLeft(layout.value.end, ' flex-row')
      record(ctx, SECTION)
    }
    const required = attributesOf(element).find(attribute => attribute.name === 'required' && attribute.kind !== 'on')
    if (!required) return
    const children = element.children.filter(child => child.type === 1)
    const control = children.length === 1 ? children[0] as ElementNode : undefined
    const name = control && componentName(control.tag, ctx.prefix)
    if (!control || !name || !CONTROLS.includes(name) || attributesOf(control).some(attribute => attribute.name === 'required' && attribute.kind !== 'on')) return
    moved.add(element)
    addAttributes(ctx, control, [ctx.code.slice(required.prop.loc.start.offset, required.prop.loc.end.offset)])
    removeAttribute(ctx, required)
    ctx.notes.add(SECTION)
    record(ctx, SECTION)
  })
  migrateComponents(ctx, SECTION, {
    FormField: { props: { required: { report: 'removed from the field, set `required` on its control. In a `UForm`, a required control blocks the submit before the schema runs.' } } }
  }, undefined, { only: element => !moved.has(element) })
  for (const statement of importsFrom(ctx, /^@nuxt\/ui(?:\/|$)/)) {
    for (const specifier of statement.specifiers) {
      if (importedName(specifier) === 'inputIdInjectionKey') {
        report(ctx, SECTION, specifier.start, '`inputIdInjectionKey` is removed: a custom control joins a `UField` through `useFieldControl` from `@nuxt/ui/field`')
      }
    }
  }
}

export default {
  section: SECTION,
  run,
  note: 'In a `UForm`, a `required` control now blocks the submit with the browser\'s message before the schema runs.'
} satisfies Migration
