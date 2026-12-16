import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UCheckbox from '../../src/runtime/components/Checkbox.vue'
import { CheckboxField, Checkbox, CheckboxIndicator, CheckboxLabel, CheckboxDescription, CheckboxContainer, CheckboxWrapper, CheckboxIcon, unstyled } from '../../src/runtime/parts/checkbox'

describe('Checkbox parts', () => {
  // The label before the checkbox, which `UCheckbox` doesn't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(CheckboxField, props.root, () => [
      h(CheckboxWrapper, null, () => [
        h(CheckboxLabel, null, () => 'Notifications'),
        h(CheckboxDescription, null, () => 'Get an email for each reply.')
      ]),
      h(CheckboxContainer, null, () => h(Checkbox, null, () => h(CheckboxIndicator, null, () => h(CheckboxIcon, { name: 'i-lucide-check' }))))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="field"] > [data-slot="checkbox-wrapper"] + [data-slot="checkbox-container"] > [data-slot="checkbox"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UCheckbox gives it', async () => {
    const parts = await mountSuspended(Composed)
    const checkbox = await mountSuspended(UCheckbox, { props: { label: 'Notifications', description: 'Get an email for each reply.', defaultChecked: true } })

    for (const slot of ['field', 'checkbox-container', 'checkbox', 'checkbox-wrapper', 'field-label', 'field-description']) {
      expect(classes(parts, slot), slot).toEqual(classes(checkbox, slot))
    }
  })

  it('is named by its label and toggles', async () => {
    const wrapper = await mountSuspended(Composed)
    const box = wrapper.find('[data-slot="checkbox"]')

    expect(box.attributes('aria-labelledby')).toBe(wrapper.find('[data-slot="field-label"]').attributes('id'))
    await box.trigger('click')
    expect(box.attributes('aria-checked')).toBe('true')
    expect(wrapper.find('[data-slot="checkbox-indicator"]').exists()).toBe(true)
  })

  it('takes the variants, `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { variant: 'card', size: 'lg', class: 'w-64', ui: { label: 'text-strong' } } } })

    const field = wrapper.find('[data-slot="field"]')
    expect(field.classes()).toContain('w-64')
    expect(field.classes()).toContain('border')
    expect(wrapper.find('[data-slot="field-label"]').classes()).toContain('text-strong')
  })

  it('exports the unstyled parts', () => {
    expect(Object.keys(unstyled)).toEqual(['Field', 'Root', 'Indicator', 'Label', 'Description'])
  })
})
