import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import { createSwitchController } from '@ui-sdk/vue/switch'
import Switch from '../../src/runtime/components/Switch.vue'
import theme from '#build/ui/switch'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'

describe('Switch', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  renderEach(Switch, [
    // Props
    ['with modelValue', { props: { modelValue: true } }],
    ['with defaultChecked', { props: { defaultChecked: true } }],
    ['with id', { props: { id: 'id' } }],
    ['with name', { props: { name: 'name' } }],
    ['with value', { props: { value: 'value' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true, defaultChecked: true } }],
    ['with checkedIcon', { props: { checkedIcon: 'i-lucide-check', defaultChecked: true } }],
    ['with uncheckedIcon', { props: { uncheckedIcon: 'i-lucide-x' } }],
    ['with label', { props: { label: 'Label' } }],
    ['with required', { props: { label: 'Label', required: true } }],
    ['with description', { props: { label: 'Label', description: 'Description' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with variant ${variant}`, { props: { variant, label: 'Label', defaultChecked: true } }]),
    ['with color neutral', { props: { color: 'neutral', defaultChecked: true } }],
    ['with highlight', { props: { highlight: true } }],
    ['with highlight neutral', { props: { highlight: true, color: 'neutral' } }],
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'inline-flex' } }],
    ['with ui', { props: { ui: { wrapper: 'ms-4' } } }],
    // Slots
    ['with label slot', { slots: { label: () => 'Label slot' } }],
    ['with description slot', { slots: { description: () => 'Description slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Switch, {
      props: {
        modelValue: true,
        required: true,
        label: 'Label',
        description: 'Description'
      }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('names and describes the switch with its label and description', async () => {
    const wrapper = await mountSuspended(Switch, { props: { label: 'Label', description: 'Description' } })
    const button = wrapper.find('[data-slot="switch"]')

    expect(button.attributes('role')).toBe('switch')
    expect(button.attributes('aria-labelledby')).toBe(wrapper.find('[data-slot="field-label"]').attributes('id'))
    expect(button.attributes('aria-describedby')).toBe(wrapper.find('[data-slot="field-description"]').attributes('id'))
  })

  it('shows the icon of its state', async () => {
    const wrapper = await mountSuspended(Switch, { props: { checkedIcon: 'i-lucide-check', uncheckedIcon: 'i-lucide-x' } })
    const [checked, unchecked] = wrapper.findAll('[data-slot="switch-icon"]')

    expect(checked!.classes()).toContain('group-data-checked:opacity-100')
    expect(unchecked!.classes()).toContain('group-data-unchecked:opacity-100')
  })

  describe('emits', () => {
    test('update:modelValue, checkedChange and change on click', async () => {
      const wrapper = mount(Switch)
      await wrapper.find('[data-slot="switch"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
      expect(wrapper.emitted('checkedChange')?.[0]?.[1]).toMatchObject({ reason: 'press' })
      expect(wrapper.emitted('change')).toMatchObject([[{ type: 'change' }]])
    })

    test('a canceled checkedChange keeps the value', async () => {
      const wrapper = mount(Switch, {
        props: {
          modelValue: false,
          onCheckedChange: (_: unknown, details: { cancel: () => void }) => details.cancel()
        }
      })
      await wrapper.find('[data-slot="switch"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.find('[data-slot="switch"]').attributes('aria-checked')).toBe('false')
    })

    test('readOnly keeps the value', async () => {
      const wrapper = mount(Switch, { props: { readOnly: true } })
      await wrapper.find('[data-slot="switch"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('controller', () => {
    test('exposes its own controller', async () => {
      const wrapper = mount(Switch)
      ;(wrapper.vm as any).controller.toggle()
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    })

    test('uses the controller it is given', async () => {
      const controller = createSwitchController()
      const wrapper = mount(Switch, { props: { controller } })
      controller.setChecked(true)
      await flushPromises()

      expect(wrapper.emitted('checkedChange')?.[0]?.[1]).toMatchObject({ reason: 'imperative' })
    })
  })

  describe('native form', () => {
    test('submits `on` or its value under its name while on', async () => {
      const wrapper = mount({
        components: { Switch },
        template: '<form><Switch name="updates" default-checked /><Switch name="digest" value="weekly" default-checked /><Switch name="off" /></form>'
      }, { attachTo: document.body })

      const data = new FormData(wrapper.find('form').element)
      expect([...data.entries()]).toEqual([['updates', 'on'], ['digest', 'weekly']])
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
          <USwitch v-model="state.value" />
        </UField>
        `
      })
      const button = wrapper.find('[data-slot="switch"]')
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
          <USwitch v-model="state.value" label="Own label" />
        </UField>
        `
      })
      await wrapper.find('form').trigger('submit')
      await flushPromises()

      const button = wrapper.find('[data-slot="switch"]')
      const labels = wrapper.findAll('label[data-slot="field-label"]')
      expect(labels.map(label => label.attributes('for'))).toEqual([button.attributes('id'), button.attributes('id')])
      expect(button.attributes('aria-invalid')).toBe('true')
      const described = button.attributes('aria-describedby')!.split(' ').map(id => wrapper.find(`[id="${id}"]`).text())
      expect(described).toEqual(['Outer description', 'Error message'])
    })
  })
})
