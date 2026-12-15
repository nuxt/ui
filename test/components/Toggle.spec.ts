import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Toggle from '../../src/runtime/components/Toggle.vue'
import { createToggleController } from '../../src/runtime/composables/controllers'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'

describe('Toggle', () => {
  const props = { 'icon': 'i-lucide-bold', 'aria-label': 'Bold' }

  renderEach(Toggle, [
    // Props
    ['with label', { props: { label: 'Bold' } }],
    ['with icon', { props }],
    ['with defaultPressed', { props: { ...props, defaultPressed: true } }],
    ['with modelValue', { props: { ...props, modelValue: true } }],
    ['with modelValue mixed', { props: { ...props, modelValue: 'mixed' as const } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with focusableWhenDisabled', { props: { ...props, disabled: true, focusableWhenDisabled: true } }],
    ['with value', { props: { ...props, value: 'bold' } }],
    ['with color', { props: { ...props, color: 'primary' } }],
    ['with variant', { props: { ...props, variant: 'outline' } }],
    ['with activeColor', { props: { ...props, modelValue: true, activeColor: 'neutral' } }],
    ['with activeVariant', { props: { ...props, modelValue: true, activeVariant: 'solid' } }],
    ['with size', { props: { ...props, size: 'xl' } }],
    ['with class', { props: { ...props, class: 'rounded-full' } }],
    ['with ui', { props: { ...props, ui: { leadingIcon: 'size-6' } } }],
    // Slots
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }]
  ])

  it('toggles the pressed state on click', async () => {
    const wrapper = await mountSuspended(Toggle, { props })
    const button = wrapper.find('button')

    expect(button.attributes('aria-pressed')).toBe('false')
    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(button.attributes('data-pressed')).toBe('')
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    expect(wrapper.emitted('pressedChange')![0]![1]).toMatchObject({ reason: 'press' })
    expect(wrapper.emitted('change')).toHaveLength(1)
  })

  it('keeps its state when the change is canceled', async () => {
    const wrapper = await mountSuspended(Toggle, { props: { ...props, onPressedChange: (_: boolean, details: { cancel: () => void }) => details.cancel() } })
    const button = wrapper.find('button')

    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('false')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('follows a controlled modelValue', async () => {
    const wrapper = await mountSuspended(Toggle, { props: { ...props, modelValue: false } })
    const button = wrapper.find('button')

    await button.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    expect(button.attributes('aria-pressed')).toBe('false')

    await wrapper.setProps({ modelValue: true })
    expect(button.attributes('aria-pressed')).toBe('true')
  })

  it('shows a mixed modelValue as partly pressed and presses it on click', async () => {
    const wrapper = await mountSuspended(Toggle, { props: { ...props, modelValue: 'mixed' } })
    const button = wrapper.find('button')

    expect(button.attributes('aria-pressed')).toBe('mixed')
    expect(button.attributes('data-mixed')).toBe('')
    expect(button.attributes('data-pressed')).toBeUndefined()

    await button.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]])

    await wrapper.setProps({ modelValue: true })
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(button.attributes('data-mixed')).toBeUndefined()
  })

  it('passes `pressed` and `mixed` to the slots', async () => {
    const wrapper = await mountSuspended(Toggle, {
      props: { 'defaultPressed': 'mixed', 'aria-label': 'Bold' },
      slots: { default: ({ pressed, mixed }: any) => `${pressed}:${mixed}` }
    })
    const button = wrapper.find('button')

    expect(button.text()).toBe('false:true')
    await button.trigger('click')
    expect(button.text()).toBe('true:false')
  })

  it('starts partly pressed with defaultPressed mixed', async () => {
    const wrapper = await mountSuspended(Toggle, { props: { ...props, defaultPressed: 'mixed' } })
    const button = wrapper.find('button')

    expect(button.attributes('aria-pressed')).toBe('mixed')
    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('true')
  })

  it('ignores a click when disabled', async () => {
    const wrapper = await mountSuspended(Toggle, { props: { ...props, disabled: true } })

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('stays focusable when disabled with focusableWhenDisabled', async () => {
    const wrapper = await mountSuspended(Toggle, { props: { ...props, disabled: true, focusableWhenDisabled: true } })
    const button = wrapper.find('button')

    expect(button.attributes('disabled')).toBeUndefined()
    expect(button.attributes('aria-disabled')).toBe('true')
  })

  it('is pressed from a controller', async () => {
    const controller = createToggleController()
    const wrapper = await mountSuspended(Toggle, { props: { ...props, controller } })

    controller.toggle()
    await flushPromises()
    expect(controller.isPressed()).toBe(true)
    expect(wrapper.find('button').attributes('aria-pressed')).toBe('true')
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    expect(wrapper.vm.controller).toBe(controller)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Toggle, { props })

    expect(await axe(wrapper.element)).toHaveNoViolations()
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
        <UField name="value" label="Bold">
          <UToggle v-model="state.value" icon="i-lucide-bold" />
        </UField>
        `
      })
      return { wrapper, button: wrapper.find('button') }
    }

    test('validate on change works', async () => {
      const { wrapper, button } = await createForm(['change'])

      await button.trigger('click')
      await button.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')
      expect(button.attributes('aria-invalid')).toBe('true')

      await button.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('names the button with the Field label', async () => {
      const { wrapper, button } = await createForm()

      expect(button.attributes('aria-labelledby')).toContain(wrapper.find('label').attributes('id'))
    })
  })
})
