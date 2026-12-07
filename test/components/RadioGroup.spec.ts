import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import RadioGroup from '../../src/runtime/components/RadioGroup.vue'
import type { RadioGroupItem } from '../../src/runtime/components/RadioGroup.vue'
import theme from '#build/ui/radio-group'
import { flushPromises, mount } from '@vue/test-utils'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'
import { createRadioGroupController } from '@ui-sdk/vue/radio'

describe('RadioGroup', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any
  const indicators = Object.keys(theme.variants.indicator) as any

  const items = [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
    { value: '3', label: 'Option 3' }
  ]

  const props = { items }

  renderEach(RadioGroup, [
    ['with items', { props }],
    ['with string items', { props: { items: ['Option 1', 'Option 2'] } }],
    ['with items without value', { props: { items: [{ label: 'Option 1' }, { label: 'Option 2' }], defaultValue: '0' } }],
    ['with modelValue', { props: { ...props, modelValue: '1' } }],
    ['with defaultValue', { props: { ...props, defaultValue: '1' } }],
    ['with name', { props: { ...props, name: 'name', defaultValue: '1' } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with disabled item', { props: { items: [items[0], { ...items[1], disabled: true }] } }],
    ['with readOnly', { props: { ...props, readOnly: true, defaultValue: '1' } }],
    ['with description', { props: { items: items.map((opt, count) => ({ ...opt, description: `Description ${count}` })) } }],
    ['with icon', { props: { items: items.map(opt => ({ ...opt, icon: 'i-lucide-rocket' })), indicator: 'hidden' } }],
    ['with icon card', { props: { items: items.map(opt => ({ ...opt, icon: 'i-lucide-rocket' })), indicator: 'hidden', variant: 'card', defaultValue: '1' } }],
    ['with icon table', { props: { items: items.map(opt => ({ ...opt, icon: 'i-lucide-rocket' })), indicator: 'hidden', variant: 'table', defaultValue: '1' } }],
    ['with highlight indicator hidden', { props: { ...props, indicator: 'hidden', variant: 'card', highlight: true, defaultValue: '1' } }],
    ['with required', { props: { ...props, legend: 'Legend', required: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size, defaultValue: '1' } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { ...props, variant, defaultValue: '1' } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { ...props, variant, highlight: true, defaultValue: '1' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { ...props, variant, color: 'neutral', defaultValue: '1' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { ...props, variant, color: 'neutral', highlight: true, defaultValue: '1' } }]),
    ...variants.map((variant: string) => [`with horizontal variant ${variant}`, { props: { ...props, variant, orientation: 'horizontal', defaultValue: '1' } }]),
    ...indicators.map((indicator: string) => [`with indicator ${indicator}`, { props: { ...props, indicator, defaultValue: '1' } }]),
    ['with ariaLabel', { props, attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'absolute' } }],
    ['with ui', { props: { ...props, ui: { wrapper: 'ms-4' } } }],
    // Slots
    ['with legend slot', { props, slots: { legend: () => 'Legend slot' } }],
    ['with label slot', { props, slots: { label: () => 'Label slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('renders an item icon next to the label only when the indicator is hidden', async () => {
    const items = [{ value: '1', label: 'Option 1', icon: 'i-lucide-rocket' }]

    const wrapper = await mountSuspended(RadioGroup, { props: { items } })
    expect(wrapper.find('[data-slot="radio-group-wrapper"] [data-slot="radio-group-icon"]').exists()).toBe(false)

    const hidden = await mountSuspended(RadioGroup, { props: { items, indicator: 'hidden' } })
    expect(hidden.find('[data-slot="radio-group-wrapper"] [data-slot="radio-group-icon"]').exists()).toBe(true)
  })

  it('renders an item icon without a label', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: { items: [{ value: 'table', icon: 'i-lucide-table' }], indicator: 'hidden' }
    })
    expect(wrapper.find('[data-slot="radio-group-wrapper"] [data-slot="radio-group-icon"]').exists()).toBe(true)
  })

  it('passes accessibility tests with icon items', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        items: [{ value: 'system', label: 'System', icon: 'i-lucide-monitor' }, { value: 'light', label: 'Light', icon: 'i-lucide-sun' }],
        variant: 'table',
        indicator: 'hidden',
        orientation: 'horizontal',
        defaultValue: 'system'
      }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('labels each radio with a `<label>` tied to it in every variant', async () => {
    for (const variant of variants) {
      const wrapper = await mountSuspended(RadioGroup, { props: { items, modelValue: '1', variant } })
      const label = wrapper.find('[data-slot="field-label"]')

      expect(label.element.tagName).toBe('LABEL')
      expect(label.attributes('for')).toBe(wrapper.find('[data-slot="radio"]').attributes('id'))
    }
  })

  it('passes the item and the value to the label slot', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: { items: [{ value: 'a', label: 'A', price: '$1' }] as RadioGroupItem<{ price: string }>[], modelValue: 'a' },
      slots: { label: ({ item, modelValue }: any) => `${item.label} ${item.price} ${modelValue}` }
    })
    expect(wrapper.find('[data-slot="field-label"]').text()).toBe('A $1 a')
  })

  describe('emits', () => {
    test('update:modelValue, valueChange and change on click', async () => {
      const wrapper = mount(RadioGroup, { props: { items: ['Option 1', 'Option 2'] } })
      await wrapper.findAll('[data-slot="radio"]')[1]!.trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([['Option 2']])
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'item-press' })
      expect(wrapper.emitted('change')).toMatchObject([[{ type: 'change' }]])
    })

    test('arrow keys check the next radio and loop', async () => {
      const wrapper = mount(RadioGroup, { props: { items: ['a', 'b', 'c'], modelValue: 'c' }, attachTo: document.body })
      const radios = wrapper.findAll('[data-slot="radio"]')

      await radios[2]!.trigger('keydown', { key: 'ArrowDown' })
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a'])
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'list-navigation' })
      wrapper.unmount()
    })

    test('a disabled item does not change', async () => {
      const wrapper = mount(RadioGroup, { props: { items: [{ label: 'a', value: 'a', disabled: true }] } })
      await wrapper.find('[data-slot="radio"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    test('readOnly keeps the value', async () => {
      const wrapper = mount(RadioGroup, { props: { items: ['a', 'b'], readOnly: true } })
      await wrapper.find('[data-slot="radio"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('controller', () => {
    test('exposes its own controller', async () => {
      const wrapper = mount(RadioGroup, { props: { items: ['a', 'b'] } })
      ;(wrapper.vm as any).controller.setValue('b')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
    })

    test('uses the controller it is given', async () => {
      const controller = createRadioGroupController()
      const wrapper = mount(RadioGroup, { props: { items: ['a', 'b'], controller } })
      controller.setValue('a')
      await flushPromises()

      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'imperative' })
      expect(controller.getValue()).toBe('a')
    })
  })

  describe('native form', () => {
    test('submits the checked value under its name', async () => {
      const wrapper = mount({
        components: { RadioGroup },
        template: `<form><RadioGroup name="plan" :items="['free', 'pro']" default-value="pro" /></form>`
      }, { attachTo: document.body })

      expect([...new FormData(wrapper.find('form').element).entries()]).toEqual([['plan', 'pro']])
      wrapper.unmount()
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== 'Option 2')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotVars: {
          items: ['Option 1', 'Option 2']
        },
        slotTemplate: `
        <UField name="value" label="Radio group">
          <URadioGroup id="input" v-model="state.value" :items="items" />
        </UField>
        `
      })
      const radios = wrapper.findAll('[data-slot="radio"]')
      return {
        wrapper,
        radios
      }
    }

    test.each([['change'], ['input']] as const)('validate on %s works', async (event) => {
      const { radios, wrapper } = await createForm([event])

      await radios[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await radios[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('the group is named by the field label, which points at no control', async () => {
      const { wrapper } = await createForm()
      const fieldLabel = wrapper.findAll('label').find(label => label.text() === 'Radio group')!

      expect(fieldLabel.attributes('for')).toBeUndefined()
      expect(wrapper.find('[data-slot="radio-group"]').attributes('aria-labelledby')).toBe(fieldLabel.attributes('id'))
    })
  })
})
