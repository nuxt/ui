import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import URadioGroup from '../../src/runtime/components/RadioGroup.vue'
import { RadioGroup, RadioGroupFieldset, RadioGroupLegend, RadioGroupItem, RadioGroupContainer, Radio, RadioIndicator, RadioGroupWrapper, RadioGroupLabel, RadioGroupDescription, unstyled } from '../../src/runtime/parts/radio-group'

describe('RadioGroup parts', () => {
  const items = [{ value: 'email', label: 'Email', description: 'One message a day.' }, { value: 'sms', label: 'SMS', description: 'Only urgent replies.' }]

  // Each description under its own label, and the radio after them
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(RadioGroup, { 'defaultValue': 'email', 'aria-labelledby': 'legend', ...props.root }, () => h(RadioGroupFieldset, null, () => [
      h(RadioGroupLegend, { id: 'legend' }, () => 'Notify me by'),
      ...items.map(item => h(RadioGroupItem, { key: item.value }, () => [
        h(RadioGroupWrapper, null, () => [
          h(RadioGroupLabel, null, () => item.label),
          h(RadioGroupDescription, null, () => item.description)
        ]),
        h(RadioGroupContainer, null, () => h(Radio, { value: item.value }, () => h(RadioIndicator)))
      ]))
    ]))
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.findAll('[data-slot="radio-group-fieldset"] > [data-slot="field"] > [data-slot="radio-group-container"] > [data-slot="radio"]')).toHaveLength(2)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes URadioGroup gives it', async () => {
    const parts = await mountSuspended(Composed)
    const group = await mountSuspended(URadioGroup, { props: { items, legend: 'Notify me by', defaultValue: 'email' } })

    for (const slot of ['radio-group', 'radio-group-fieldset', 'radio-group-legend', 'field', 'radio-group-container', 'radio', 'radio-indicator', 'radio-group-wrapper', 'field-label', 'field-description']) {
      expect(classes(parts, slot), slot).toEqual(classes(group, slot))
    }
  })

  it('selects one radio', async () => {
    const wrapper = await mountSuspended(Composed)
    const radios = wrapper.findAll('[data-slot="radio"]')

    expect(wrapper.find('[role="radiogroup"]').attributes('aria-labelledby')).toBe('legend')
    await radios[1]!.trigger('click')
    expect(radios[1]!.attributes('aria-checked')).toBe('true')
    expect(radios[0]!.attributes('aria-checked')).toBe('false')
  })

  it('takes the variants, `ui` and `class` on the root', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { variant: 'card', orientation: 'horizontal', class: 'w-96', ui: { legend: 'sr-only' } } } })

    expect(wrapper.find('[data-slot="radio-group"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="radio-group-fieldset"]').classes()).toContain('flex-row')
    expect(wrapper.find('[data-slot="field"]').classes()).toContain('border')
    expect(wrapper.find('[data-slot="radio-group-legend"]').classes()).toContain('sr-only')
  })

  it('exports the unstyled parts', () => {
    expect(Object.keys(unstyled)).toEqual(['Root', 'Item', 'Radio', 'Indicator', 'Label', 'Description'])
  })
})
