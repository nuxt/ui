import type { Context, DirectiveNode, ElementNode } from '../ast'
import { keyName, parseExpression, record, report } from '../ast'
import type { Migration } from '..'
import { addAttributes, attributesOf, componentOf, migrateComponents, removeAttribute, templateSlots, walkComponents } from '../components'
import { importedName, importsFrom } from '../imports'

const SECTION = 'field'

/** The v4 controls a FormField can hold. */
const CONTROLS = ['Input', 'Textarea', 'Select', 'SelectMenu', 'InputMenu', 'InputNumber', 'InputTags', 'InputDate', 'InputTime', 'PinInput', 'Checkbox', 'CheckboxGroup', 'RadioGroup', 'Switch', 'Slider', 'ColorPicker', 'FileUpload']

/** The default slot gives the `state` of the field, not `disabled`: `{ disabled }` is `{ state: { disabled } }`. */
function migrateSlot(ctx: Context, slot: DirectiveNode) {
  if (slot.exp?.type !== 4 || !slot.exp.content.trim()) return
  // One character before the pattern, the `(` of the function
  const fn = parseExpression(`(${slot.exp.content}) => 0`, slot.exp.loc.start.offset - 1)
  const param = fn?.type === 'ArrowFunctionExpression' ? fn.params[0] : undefined
  const pattern = param?.type === 'AssignmentPattern' ? param.left : param
  if (pattern?.type === 'ObjectPattern') {
    const disabled = pattern.properties.find((property: any) => property.type === 'ObjectProperty' && keyName(property) === 'disabled')
    if (disabled) {
      ctx.s.appendLeft(disabled.start, 'state: { ')
      ctx.s.appendRight(disabled.end, ' }')
      record(ctx, SECTION)
    }
  } else if (pattern?.type === 'Identifier' && new RegExp(`(?<![\\w$.])${pattern.name.replace(/\$/g, '\\$')}\\s*\\??\\.\\s*disabled\\b`).test(ctx.code)) {
    report(ctx, SECTION, slot.loc.start.offset, `\`${pattern.name}.disabled\` in ${ctx.prefix}FormField: the slot gives the \`state\` of the field, read \`${pattern.name}.state.disabled\``)
  }
}

/** `required` moves from FormField to its control, where the field holds one Nuxt UI control alone. Elsewhere it is reported. */
function run(ctx: Context) {
  const moved = new Set<unknown>()
  walkComponents(ctx, (element, component) => {
    if (component !== 'FormField') return
    // `<UFormField v-slot="{ disabled }">` or `<template #default="{ disabled }">`
    const slot = element.props.find((prop): prop is DirectiveNode => prop.type === 7 && prop.name === 'slot') ?? templateSlots(element).find(slot => slot.name === 'default')?.prop
    if (slot) migrateSlot(ctx, slot)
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
    const name = control && componentOf(ctx, control.tag)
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
