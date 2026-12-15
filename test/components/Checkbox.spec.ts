import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { mount, flushPromises } from '@vue/test-utils'
import { createCheckboxController } from '@ui-sdk/vue/checkbox'
import Checkbox from '../../src/runtime/components/Checkbox.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/checkbox'

describe('Checkbox', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any
  const indicators = Object.keys(theme.variants.indicator) as any

  renderEach(Checkbox, [
    // Props
    ['with modelValue', { props: { modelValue: true } }],
    ['with defaultChecked', { props: { defaultChecked: true } }],
    ['with id', { props: { id: 'id' } }],
    ['with name', { props: { name: 'name' } }],
    ['with value', { props: { value: 'value' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true, defaultChecked: true } }],
    ['with icon', { props: { icon: 'i-lucide-heart', defaultChecked: true } }],
    ['with indeterminate', { props: { defaultChecked: 'indeterminate' } }],
    ['with indeterminateIcon', { props: { defaultChecked: 'indeterminate', indeterminateIcon: 'i-lucide-trash' } }],
    ['with label', { props: { label: 'Label' } }],
    ['with required', { props: { label: 'Label', required: true } }],
    ['with description', { props: { label: 'Label', description: 'Description' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size, defaultChecked: true } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant, defaultChecked: true } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true, defaultChecked: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral', defaultChecked: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true, defaultChecked: true } }]),
    ...indicators.map((indicator: string) => [`with indicator ${indicator}`, { props: { indicator, defaultChecked: true } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'inline-flex' } }],
    ['with ui', { props: { ui: { wrapper: 'ms-4' } } }],
    // Slots
    ['with label slot', { slots: { label: () => 'Label slot' } }],
    ['with description slot', { slots: { description: () => 'Description slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Test checkbox',
        description: 'Description'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('names and describes the checkbox with its label and description', async () => {
    const wrapper = await mountSuspended(Checkbox, { props: { label: 'Label', description: 'Description' } })
    const button = wrapper.find('[data-slot="checkbox"]')
    const label = wrapper.find('[data-slot="field-label"]')
    const description = wrapper.find('[data-slot="field-description"]')

    expect(label.element.tagName).toBe('LABEL')
    expect(label.attributes('for')).toBe(button.attributes('id'))
    expect(button.attributes('aria-labelledby')).toBe(label.attributes('id'))
    expect(button.attributes('aria-describedby')).toBe(description.attributes('id'))
  })

  it('keeps a `<label>` in the card variant, which covers the card', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: { label: 'Label', variant: 'card' },
      slots: { label: () => 'Custom' }
    })
    const label = wrapper.find('[data-slot="field-label"]')

    expect(label.element.tagName).toBe('LABEL')
    expect(label.classes()).toContain('before:absolute')
  })

  describe('emits', () => {
    test('update:modelValue, checkedChange and change on click', async () => {
      const wrapper = mount(Checkbox, { props: { label: 'Label' } })
      await wrapper.find('[data-slot="checkbox"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
      expect(wrapper.emitted('checkedChange')?.[0]?.[0]).toBe(true)
      expect(wrapper.emitted('checkedChange')?.[0]?.[1]).toMatchObject({ reason: 'press' })
      expect(wrapper.emitted('change')).toMatchObject([[{ type: 'change' }]])
    })

    test('clicking the label toggles it', async () => {
      const wrapper = mount(Checkbox, { props: { label: 'Label' }, attachTo: document.body })
      await wrapper.find('[data-slot="field-label"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
      wrapper.unmount()
    })

    test('a canceled checkedChange keeps the value', async () => {
      const wrapper = mount(Checkbox, {
        props: {
          modelValue: false,
          onCheckedChange: (_: unknown, details: { cancel: () => void }) => details.cancel()
        }
      })
      await wrapper.find('[data-slot="checkbox"]').trigger('click')

      expect(wrapper.emitted('checkedChange')).toHaveLength(1)
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.find('[data-slot="checkbox"]').attributes('aria-checked')).toBe('false')
    })

    test('readOnly keeps the value', async () => {
      const wrapper = mount(Checkbox, { props: { readOnly: true } })
      await wrapper.find('[data-slot="checkbox"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    test('an indeterminate checkbox checks on click', async () => {
      const wrapper = mount(Checkbox, { props: { modelValue: 'indeterminate' } })
      expect(wrapper.find('[data-slot="checkbox"]').attributes('aria-checked')).toBe('mixed')

      await wrapper.find('[data-slot="checkbox"]').trigger('click')
      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    })
  })

  describe('controller', () => {
    test('exposes its own controller', async () => {
      const wrapper = mount(Checkbox)
      ;(wrapper.vm as any).controller.toggle()
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    })

    test('uses the controller it is given', async () => {
      const controller = createCheckboxController()
      const wrapper = mount(Checkbox, { props: { controller } })
      controller.setChecked(true)
      await flushPromises()

      expect(wrapper.emitted('checkedChange')?.[0]?.[1]).toMatchObject({ reason: 'imperative' })
      expect(controller.getChecked()).toBe(true)
    })
  })

  describe('native form', () => {
    test('submits its value under its name while checked', async () => {
      const wrapper = mount({
        components: { Checkbox },
        template: '<form><Checkbox name="terms" value="yes" default-checked /><Checkbox name="news" /></form>'
      }, { attachTo: document.body })

      const data = new FormData(wrapper.find('form').element)
      expect([...data.entries()]).toEqual([['terms', 'yes']])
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
            if (!state.value)
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotTemplate: `
        <UField name="value">
          <UCheckbox v-model="state.value" />
        </UField>
        `
      })
      const button = wrapper.find('[data-slot="checkbox"]')
      return {
        wrapper,
        button
      }
    }

    test.each([['change'], ['input']] as const)('validate on %s works', async (event) => {
      const { button, wrapper } = await createForm([event])
      await button.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')

      await button.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')
    })

    test('keeps the error and description of a UField around it with a label of its own', async () => {
      const wrapper = await renderForm({
        props: {
          validateOnInputDelay: 0,
          async validate() {
            return [{ name: 'value', message: 'Error message' }]
          }
        },
        slotTemplate: `
        <UField name="value" label="Terms" description="Outer description">
          <UCheckbox v-model="state.value" label="Own label" />
        </UField>
        `
      })
      await wrapper.find('form').trigger('submit')
      await flushPromises()

      const button = wrapper.find('[data-slot="checkbox"]')
      const labels = wrapper.findAll('label[data-slot="field-label"]')
      expect(labels.map(label => label.attributes('for'))).toEqual([button.attributes('id'), button.attributes('id')])
      expect(button.attributes('aria-invalid')).toBe('true')
      const described = button.attributes('aria-describedby')!.split(' ').map(id => wrapper.find(`[id="${id}"]`).text())
      expect(described).toEqual(['Outer description', 'Error message'])
    })
  })
})
