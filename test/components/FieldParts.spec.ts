import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h, nextTick } from 'vue'
import type { Component } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UField from '../../src/runtime/components/Field.vue'
import UInput from '../../src/runtime/components/Input.vue'
import { Field, FieldLabel, FieldDescription, FieldError, FieldSet, FieldLegend, FieldGroup, unstyled, useFieldControl } from '../../src/runtime/parts/field'

describe('Field parts', () => {
  // The description under the error, which `UField` renders above it
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Field, { name: 'username', ...props.root }, () => [
      h(FieldLabel, () => 'Username'),
      // `h` can't infer the generics of `UInput` from its props
      h(UInput as Component, { required: true }),
      h(FieldError, { match: 'valueMissing' }, () => 'Choose a username.'),
      h(FieldDescription, () => 'Lowercase letters and numbers.')
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, selector: string) => wrapper.find(selector).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)
    const input = wrapper.find('input')

    expect(wrapper.find('label[data-slot="field-label"]').attributes('for')).toBe(input.attributes('id'))
    expect(input.attributes('aria-describedby')).toContain(wrapper.find('[data-slot="field-description"]').attributes('id'))
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UField gives it', async () => {
    for (const root of [{}, { size: 'lg', orientation: 'horizontal' }]) {
      const parts = await mountSuspended(Composed, { props: { root } })
      const field = await mountSuspended(UField, { props: { label: 'Username', description: 'Lowercase letters and numbers.', ...root } as any, slots: { default: () => h(UInput) } })

      expect(classes(parts, '[data-slot="field"]')).toEqual(classes(field, '[data-slot="field"]'))
      expect(classes(parts, '[data-slot="field-label"]')).toEqual(classes(field, '[data-slot="field-label"]'))
      expect(classes(parts, '[data-slot="field-description"]')).toEqual(classes(field, '[data-slot="field-description"]'))
    }
  })

  it('shows the error the browser gives once the control is invalid', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="field-error"]').exists()).toBe(false)
    wrapper.find('input').element.checkValidity()
    await wrapper.find('input').trigger('blur')
    await nextTick()
    expect(wrapper.find('input').attributes('aria-invalid')).toBe('true')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Field, { class: 'w-96', ui: { label: 'uppercase' } }, () => [
        h(FieldLabel, () => 'Username'),
        h(FieldDescription, { class: 'italic' }, () => 'Lowercase.')
      ])
    }))

    expect(wrapper.find('[data-slot="field"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="field-label"]').classes()).toContain('uppercase')
    expect(wrapper.find('[data-slot="field-description"]').classes()).toContain('italic')
  })

  it('renders a field set with its legend and a column of fields', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(FieldSet, () => [
        h(FieldLegend, () => 'Address'),
        h(FieldGroup, () => [
          h(Field, () => [h(FieldLabel, () => 'Street'), h(UInput)]),
          h(Field, () => [h(FieldLabel, () => 'City'), h(UInput)])
        ])
      ])
    }))

    expect(wrapper.find('fieldset > legend[data-slot="field-legend"]').exists()).toBe(true)
    expect(wrapper.findAll('[data-slot="field-group"] > [data-slot="field"]')).toHaveLength(2)
  })

  it('takes a description right inside the set, outside a field', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(FieldSet, () => [
        h(FieldLegend, () => 'Address'),
        h(FieldDescription, () => 'We need your address to deliver your order.')
      ])
    }))

    const description = wrapper.find('fieldset > [data-slot="field-description"]')
    expect(description.classes()).toContain('text-muted')
    expect(wrapper.find('fieldset').attributes('aria-describedby')).toBe(description.attributes('id'))
  })

  it('exports useFieldControl to join a control of your own to a UField', async () => {
    const Custom = defineComponent({
      setup() {
        const field = useFieldControl()
        return () => h('input', field?.props({}))
      }
    })
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(UField, { label: 'Custom', description: 'Described' }, () => h(Custom))
    }))
    await nextTick()

    const input = wrapper.find('input')
    expect(wrapper.find('label').attributes('for')).toBe(input.attributes('id'))
    expect(input.attributes('aria-describedby')).toBe(wrapper.find('[data-slot="field-description"]').attributes('id'))
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, () => h(unstyled.Label, () => 'Username'))
    }))

    expect(wrapper.find('[data-slot="field"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="field-label"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the theme variants and the error with the options of UI SDK', () => {
    expectTypeOf<ComponentProps<typeof Field>>().toHaveProperty('size')
    expectTypeOf<ComponentProps<typeof Field>>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof FieldError>>().toHaveProperty('match')
  })
})
