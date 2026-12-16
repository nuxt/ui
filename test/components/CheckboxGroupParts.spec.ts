import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UCheckboxGroup from '../../src/runtime/components/CheckboxGroup.vue'
import { CheckboxGroup, CheckboxGroupFieldset, CheckboxGroupLegend, unstyled } from '../../src/runtime/parts/checkbox-group'
import { CheckboxField, Checkbox, CheckboxIndicator, CheckboxLabel, CheckboxContainer, CheckboxWrapper } from '../../src/runtime/parts/checkbox'

describe('CheckboxGroup parts', () => {
  const items = [{ value: 'email', label: 'Email' }, { value: 'sms', label: 'SMS' }]

  // Each item is made of the checkbox parts
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(CheckboxGroup, { 'defaultValue': ['email'], 'aria-labelledby': 'legend', ...props.root }, () => h(CheckboxGroupFieldset, null, () => [
      h(CheckboxGroupLegend, { id: 'legend' }, () => 'Notify me by'),
      ...items.map(item => h(CheckboxField, { key: item.value }, () => [
        h(CheckboxContainer, null, () => h(Checkbox, { value: item.value }, () => h(CheckboxIndicator))),
        h(CheckboxWrapper, null, () => h(CheckboxLabel, null, () => item.label))
      ]))
    ]))
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.findAll('[data-slot="checkbox-group-fieldset"] > [data-slot="field"] [data-slot="checkbox"]')).toHaveLength(2)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives the group the classes UCheckboxGroup gives it', async () => {
    const parts = await mountSuspended(Composed)
    const group = await mountSuspended(UCheckboxGroup, { props: { items, legend: 'Notify me by', defaultValue: ['email'] } })

    for (const slot of ['checkbox-group', 'checkbox-group-fieldset', 'checkbox-group-legend']) {
      expect(classes(parts, slot), slot).toEqual(classes(group, slot))
    }
  })

  it('checks the items into one value', async () => {
    const wrapper = await mountSuspended(Composed)
    const boxes = wrapper.findAll('[data-slot="checkbox"]')

    expect(boxes[0]!.attributes('aria-checked')).toBe('true')
    await boxes[1]!.trigger('click')
    expect(boxes[1]!.attributes('aria-checked')).toBe('true')
    expect(wrapper.find('[data-slot="checkbox-group"]').attributes('aria-labelledby')).toBe('legend')
  })

  it('takes the variants, `ui` and `class` on the root', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { orientation: 'horizontal', class: 'w-96', ui: { legend: 'sr-only' } } } })

    expect(wrapper.find('[data-slot="checkbox-group"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="checkbox-group-fieldset"]').classes()).toContain('flex-row')
    expect(wrapper.find('[data-slot="checkbox-group-legend"]').classes()).toContain('sr-only')
  })

  it('exports the unstyled part', () => {
    expect(Object.keys(unstyled)).toEqual(['Root'])
  })
})
