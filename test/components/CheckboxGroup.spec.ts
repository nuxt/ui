import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises, mount } from '@vue/test-utils'
import { createCheckboxGroupController } from '@ui-sdk/vue/checkbox'
import CheckboxGroup from '../../src/runtime/components/CheckboxGroup.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/checkbox-group'
import themeCheckbox from '#build/ui/checkbox'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'

describe('CheckboxGroup', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any
  const indicators = Object.keys(themeCheckbox.variants.indicator) as any

  const items = [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
    { value: '3', label: 'Option 3' }
  ]

  const props = { items }

  renderEach(CheckboxGroup, [
    ['with items', { props }],
    ['with string items', { props: { items: ['Option 1', 'Option 2'] } }],
    ['with items without value', { props: { items: [{ label: 'Option 1' }, { label: 'Option 2' }], defaultValue: ['0'] } }],
    ['with modelValue', { props: { ...props, modelValue: ['1'] } }],
    ['with defaultValue', { props: { ...props, defaultValue: ['1'] } }],
    ['with name', { props: { ...props, name: 'name', defaultValue: ['1'] } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with disabled item', { props: { items: [items[0], { ...items[1], disabled: true }] } }],
    ['with readOnly', { props: { ...props, readOnly: true, defaultValue: ['1'] } }],
    ['with selectAll', { props: { ...props, selectAll: true, defaultValue: ['1'] } }],
    ['with selectAll label', { props: { ...props, selectAll: { label: 'All options', description: 'Every option' } } }],
    ['with description', { props: { items: items.map((opt, count) => ({ ...opt, description: `Description ${count}` })) } }],
    ['with icon', { props: { items: items.map(opt => ({ ...opt, icon: 'i-lucide-rocket' })), indicator: 'hidden' } }],
    ['with icon card', { props: { items: items.map(opt => ({ ...opt, icon: 'i-lucide-rocket' })), indicator: 'hidden', variant: 'card', defaultValue: ['1'] } }],
    ['with icon table', { props: { items: items.map(opt => ({ ...opt, icon: 'i-lucide-rocket' })), indicator: 'hidden', variant: 'table', defaultValue: ['1'] } }],
    ['with highlight indicator hidden', { props: { ...props, indicator: 'hidden', variant: 'card', highlight: true, defaultValue: ['1'] } }],
    ['with required', { props: { ...props, legend: 'Legend', required: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size, defaultValue: ['1'] } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { ...props, variant, defaultValue: ['1'] } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { ...props, variant, highlight: true, defaultValue: ['1'] } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { ...props, variant, color: 'neutral', defaultValue: ['1'] } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { ...props, variant, color: 'neutral', highlight: true, defaultValue: ['1'] } }]),
    ...variants.map((variant: string) => [`with horizontal variant ${variant}`, { props: { ...props, variant, orientation: 'horizontal', defaultValue: ['1'] } }]),
    ...indicators.map((indicator: string) => [`with indicator ${indicator}`, { props: { ...props, indicator, defaultValue: ['1'] } }]),
    ['with ariaLabel', { props, attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'absolute' } }],
    ['with ui', { props: { ...props, ui: { fieldset: 'gap-x-4', label: 'text-red' } } }],
    // Slots
    ['with legend slot', { props, slots: { legend: () => 'Legend slot' } }],
    ['with label slot', { props, slots: { label: () => 'Label slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        items: [
          { value: '1', label: 'Option 1', description: 'Description 1' },
          { value: '2', label: 'Option 2' }
        ],
        legend: 'Legend',
        selectAll: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('passes accessibility tests with icon items', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        items: [{ value: 'system', label: 'System', icon: 'i-lucide-monitor' }, { value: 'light', label: 'Light', icon: 'i-lucide-sun' }],
        variant: 'table',
        indicator: 'hidden',
        orientation: 'horizontal',
        defaultValue: ['system']
      }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('lets an item icon win over the group icon', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        icon: 'i-lucide-heart',
        items: [{ value: '1', label: 'Option 1', icon: 'i-lucide-rocket' }, { value: '2', label: 'Option 2' }],
        defaultValue: ['1', '2']
      }
    })
    const icons = wrapper.findAllComponents({ name: 'Icon' }) as any[]
    expect(icons.map(icon => icon.props('name'))).toEqual(['i-lucide-rocket', 'i-lucide-heart'])
  })

  it('renders an item icon next to the label only when the indicator is hidden', async () => {
    const items = [{ value: '1', label: 'Option 1', icon: 'i-lucide-rocket' }]

    const wrapper = await mountSuspended(CheckboxGroup, { props: { items } })
    expect(wrapper.find('[data-slot="checkbox-group-wrapper"] [data-slot="checkbox-group-icon"]').exists()).toBe(false)

    const hidden = await mountSuspended(CheckboxGroup, { props: { items, indicator: 'hidden' } })
    expect(hidden.find('[data-slot="checkbox-group-wrapper"] [data-slot="checkbox-group-icon"]').exists()).toBe(true)
  })

  it('renders an item icon without a label', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: { items: [{ value: 'table', icon: 'i-lucide-table' }], indicator: 'hidden' }
    })
    expect(wrapper.find('[data-slot="checkbox-group-wrapper"] [data-slot="checkbox-group-icon"]').exists()).toBe(true)
  })

  it('labels each checkbox with a `<label>` tied to it in every variant', async () => {
    for (const variant of variants) {
      const wrapper = await mountSuspended(CheckboxGroup, { props: { items: [{ value: '1', label: 'Option 1' }], variant } })
      const label = wrapper.find('[data-slot="field-label"]')

      expect(label.element.tagName).toBe('LABEL')
      expect(label.attributes('for')).toBe(wrapper.find('[data-slot="checkbox"]').attributes('id'))
    }
  })

  describe('emits', () => {
    test('update:modelValue, valueChange and change on click', async () => {
      const wrapper = mount(CheckboxGroup, { props: { items: ['Option 1', 'Option 2'] } })
      await wrapper.findAll('[data-slot="checkbox"]')[1]!.trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([[['Option 2']]])
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'item-press' })
      expect(wrapper.emitted('change')).toMatchObject([[{ type: 'change' }]])
    })

    test('keeps the value in the order of the items', async () => {
      const wrapper = mount(CheckboxGroup, { props: { items: ['a', 'b', 'c'], modelValue: ['c'] }, attachTo: document.body })
      await flushPromises()
      await wrapper.findAll('[data-slot="checkbox"]')[0]!.trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([[['a', 'c']]])
      wrapper.unmount()
    })

    test('a disabled item does not change', async () => {
      const wrapper = mount(CheckboxGroup, { props: { items: [{ label: 'a', value: 'a', disabled: true }] } })
      await wrapper.find('[data-slot="checkbox"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    test('readOnly keeps the value', async () => {
      const wrapper = mount(CheckboxGroup, { props: { items: ['a'], readOnly: true } })
      await wrapper.find('[data-slot="checkbox"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('selectAll', () => {
    test('is mixed while some items are checked, and checks every enabled item', async () => {
      const wrapper = mount(CheckboxGroup, {
        props: { items: ['a', 'b', { label: 'c', value: 'c', disabled: true }], modelValue: ['a'], selectAll: { label: 'All' } }
      })
      const parent = wrapper.find('[data-slot="checkbox"]')
      expect(parent.attributes('aria-checked')).toBe('mixed')
      expect(wrapper.find('[data-slot="field-label"]').text()).toBe('All')

      await parent.trigger('click')
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a', 'b']])
    })

    test('takes indeterminateIcon while mixed', async () => {
      const wrapper = mount(CheckboxGroup, {
        props: { items: ['a', 'b'], modelValue: ['a'], selectAll: true, indeterminateIcon: 'i-lucide-trash' }
      })
      expect((wrapper.findAllComponents({ name: 'Icon' }) as any[])[0].props('name')).toBe('i-lucide-trash')
    })

    test('submits nothing itself', async () => {
      const wrapper = mount({
        components: { CheckboxGroup },
        template: `<form><CheckboxGroup name="fruits" :items="['apple', 'pear']" :default-value="['apple', 'pear']" select-all /></form>`
      }, { attachTo: document.body })

      expect([...new FormData(wrapper.find('form').element).entries()]).toEqual([['fruits', 'apple'], ['fruits', 'pear']])
      wrapper.unmount()
    })
  })

  describe('controller', () => {
    test('exposes its own controller', async () => {
      const wrapper = mount(CheckboxGroup, { props: { items: ['a', 'b'] } })
      ;(wrapper.vm as any).controller.setValue(['b'])
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['b']]])
    })

    test('uses the controller it is given', async () => {
      const controller = createCheckboxGroupController()
      const wrapper = mount(CheckboxGroup, { props: { items: ['a', 'b'], controller } })
      controller.setValue(['a'])
      await flushPromises()

      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'imperative' })
      expect(controller.getValue()).toEqual(['a'])
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (!state.value?.includes('Option 2'))
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotVars: {
          items: ['Option 1', 'Option 2']
        },
        slotTemplate: `
        <UField name="value" label="Checkbox group">
          <UCheckboxGroup id="input" v-model="state.value" :items="items" />
        </UField>
        `
      })
      const buttons = wrapper.findAll('[data-slot="checkbox"]')
      return {
        wrapper,
        buttons
      }
    }

    test.each([['change'], ['input']] as const)('validate on %s works', async (event) => {
      const { buttons, wrapper } = await createForm([event])

      await buttons[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await buttons[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('the group is named by the field label, which points at no control', async () => {
      const { wrapper } = await createForm()
      const fieldLabel = wrapper.findAll('label').find(label => label.text() === 'Checkbox group')!

      expect(fieldLabel.attributes('for')).toBeUndefined()
      expect(wrapper.find('[data-slot="checkbox-group"]').attributes('aria-labelledby')).toBe(fieldLabel.attributes('id'))
    })
  })
})
