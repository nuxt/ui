import { reactive } from 'vue'
import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises } from '@vue/test-utils'
import OtpInput from '../../src/runtime/components/OtpInput.vue'
import { createOTPInputController } from '../../src/runtime/composables/controllers'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/otp-input'

describe('OtpInput', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  renderEach(OtpInput, [
    // Props
    ['with modelValue', { props: { modelValue: '1' } }],
    ['with defaultValue', { props: { defaultValue: '1' } }],
    ['with id', { props: { id: 'otp-input-id' } }],
    ['with name', { props: { name: 'otp-input-name' } }],
    ['with pattern', { props: { pattern: 'alphanumeric' } }],
    ['with placeholder', { props: { placeholder: '○' } }],
    ['with maxLength', { props: { maxLength: 4 } }],
    ['with separator', { props: { separator: 3 } }],
    ['with separator positions', { props: { maxLength: 7, separator: [3, 4] } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true, defaultValue: '123456' } }],
    ['with required', { props: { required: true } }],
    ['with mask', { props: { mask: true, defaultValue: '123' } }],
    ['with autoComplete', { props: { autoComplete: 'off' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { class: 'absolute' } }],
    ['with ui', { props: { ui: { root: 'gap-3', group: 'gap-0', slot: 'rounded-full', separator: 'text-muted' } } }],
    // Slots
    ['with separator slot', { props: { separator: 3 }, slots: { separator: () => '=' } }]
  ])

  const input = (wrapper: { find: (selector: string) => any }) => wrapper.find('[data-slot="otp-input-control"]')
  const slots = (wrapper: { findAll: (selector: string) => any[] }) => wrapper.findAll('[data-slot="otp-input-slot"]').map(slot => slot.text())

  it('renders the parts of UI SDK', async () => {
    const wrapper = await mountSuspended(OtpInput, { props: { id: 'code', name: 'code', separator: 3 }, attrs: { 'aria-label': 'Code' } })

    expect(wrapper.findAll('[data-slot="otp-input"] > [data-slot="otp-input-group"]')).toHaveLength(2)
    expect(wrapper.findAll('[data-slot="otp-input-slot"]')).toHaveLength(6)
    expect(wrapper.find('[data-slot="otp-input-separator"]').text()).toBe('•')
    expect(input(wrapper).attributes()).toMatchObject({ 'id': 'code', 'name': 'code', 'aria-label': 'Code', 'autocomplete': 'one-time-code', 'inputmode': 'numeric', 'maxlength': '6' })
  })

  it('shows the code in the slots, the placeholder in the empty ones', async () => {
    const wrapper = await mountSuspended(OtpInput, { props: { maxLength: 4, defaultValue: '12', placeholder: '○' } })
    expect(slots(wrapper)).toEqual(['1', '2', '○', '○'])

    await wrapper.setProps({ mask: true })
    expect(slots(wrapper)).toEqual(['•', '•', '○', '○'])
  })

  it('keeps only the characters the pattern accepts', async () => {
    const wrapper = await mountSuspended(OtpInput)

    await input(wrapper).setValue('1')
    await input(wrapper).setValue('1a')
    await input(wrapper).setValue('12')
    expect(wrapper.emitted('update:modelValue')).toEqual([['1'], ['12']])
    expect(slots(wrapper).slice(0, 3)).toEqual(['1', '2', ''])
  })

  it('keeps its code when the change is canceled', async () => {
    const wrapper = await mountSuspended(OtpInput, { props: { defaultValue: '12', onValueChange: (_: string, details: { cancel: () => void }) => details.cancel() } })

    await input(wrapper).setValue('123')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect((input(wrapper).element as HTMLInputElement).value).toBe('12')
  })

  it('is filled from a controller', async () => {
    const controller = createOTPInputController()
    const wrapper = await mountSuspended(OtpInput, { props: { controller } })

    controller.setValue('123456')
    await flushPromises()
    expect(controller.getValue()).toBe('123456')
    expect(wrapper.emitted('update:modelValue')).toEqual([['123456']])
    expect(wrapper.emitted('valueCommit')![0]![1]).toMatchObject({ reason: 'imperative' })
    expect(wrapper.vm.controller).toBe(controller)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(OtpInput, {
      props: {
        maxLength: 4,
        placeholder: '○',
        required: true
      },
      attrs: { 'aria-label': 'Verification code' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = await mountSuspended(OtpInput)
      await input(wrapper).setValue('123')
      expect(wrapper.emitted('update:modelValue')).toEqual([['123']])
      expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'input-change' })
      expect(wrapper.emitted('change')).toBeUndefined()
    })

    test('change event once every slot is filled', async () => {
      const wrapper = await mountSuspended(OtpInput, { props: { maxLength: 4 } })
      await input(wrapper).setValue('1234')
      expect(wrapper.emitted('valueCommit')![0]![0]).toBe('1234')
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('focus and blur events', async () => {
      const wrapper = await mountSuspended(OtpInput)
      await input(wrapper).trigger('focusin')
      await input(wrapper).trigger('focusout')
      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focusin' }]], blur: [[{ type: 'focusout' }]] })
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        state: reactive({ value: '' }),
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== '123456')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotTemplate: `
        <UField name="value">
          <UOtpInput id="input" v-model="state.value" />
        </UField>
        `
      })
      return {
        wrapper,
        input: wrapper.find('#input')
      }
    }

    test('validate on change works', async () => {
      const { input, wrapper } = await createForm(['change'])

      await input.setValue('1234')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')

      await input.setValue('111111')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('123456')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on blur works', async () => {
      const { input, wrapper } = await createForm(['blur'])

      await input.setValue('1234')
      await input.trigger('focusout')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('123456')
      await input.trigger('focusout')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { input, wrapper } = await createForm(['input'])

      await input.setValue('1234')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('123456')
      await flushPromises()
      expect(wrapper.html()).not.toContain('Error message')
    })

    test('validates on change a code set from the controller before it is complete', async () => {
      const wrapper = await renderForm({
        state: reactive({ value: '' }),
        props: {
          validateOn: ['change'],
          validateOnInputDelay: 0,
          validate: (state: any) => state.value.length < 3 ? [{ name: 'value', message: 'Error message' }] : []
        },
        slotTemplate: `
        <UField name="value">
          <UOtpInput v-model="state.value" />
        </UField>
        `
      })
      await (wrapper.vm as any).submit()
      await flushPromises()
      expect(wrapper.html()).toContain('Error message')

      ;(wrapper.findComponent(OtpInput).vm as any).controller.setValue('123')
      await flushPromises()
      expect(wrapper.html()).not.toContain('Error message')
    })
  })
})
