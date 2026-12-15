import { reactive } from 'vue'
import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises } from '@vue/test-utils'
import PasswordInput from '../../src/runtime/components/PasswordInput.vue'
import { createPasswordInputController } from '../../src/runtime/composables/controllers'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/password-input'

describe('PasswordInput', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  renderEach(PasswordInput, [
    // Props
    ['with modelValue', { props: { modelValue: 'hunter22' } }],
    ['with defaultValue', { props: { defaultValue: 'hunter22' } }],
    ['with id', { props: { id: 'password-id' } }],
    ['with name', { props: { name: 'password' } }],
    ['with placeholder', { props: { placeholder: 'Password' } }],
    ['with visible', { props: { visible: true, defaultValue: 'hunter22' } }],
    ['with autoComplete', { props: { autoComplete: 'new-password' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true } }],
    ['with required', { props: { required: true } }],
    ['with icon', { props: { icon: 'i-lucide-lock' } }],
    ['without toggle', { props: { toggle: false } }],
    ['with toggle props', { props: { toggle: { color: 'primary', variant: 'soft' } } }],
    ['with showIcon and hideIcon', { props: { showIcon: 'i-lucide-eye-closed', hideIcon: 'i-lucide-eye' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { class: 'w-full' } }],
    ['with ui', { props: { ui: { root: 'rounded-full', control: 'font-mono', toggle: 'rounded-full' } } }],
    // Slots
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }]
  ])

  const control = (wrapper: { find: (selector: string) => any }) => wrapper.find('[data-slot="password-input-control"]')
  const toggle = (wrapper: { find: (selector: string) => any }) => wrapper.find('[data-slot="password-input-toggle"]')

  // Types like a person: UI SDK reads a value set from code as its own write, not as typing
  async function type(input: { element: Element, trigger: (event: string) => Promise<void> }, value: string) {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input.element, value)
    await input.trigger('input')
  }

  it('renders the parts of UI SDK', async () => {
    const wrapper = await mountSuspended(PasswordInput, { props: { id: 'password', name: 'password' } })

    expect(control(wrapper).attributes()).toMatchObject({ id: 'password', name: 'password', type: 'password', autocomplete: 'current-password' })
    expect(toggle(wrapper).element.tagName).toBe('BUTTON')
    expect(toggle(wrapper).attributes()).toMatchObject({ 'type': 'button', 'aria-pressed': 'false', 'aria-controls': 'password', 'aria-label': 'Show password' })
  })

  it('shows and hides the password with the toggle, and keeps the name of the toggle', async () => {
    const wrapper = await mountSuspended(PasswordInput, { props: { defaultValue: 'hunter22' } })

    await toggle(wrapper).trigger('click')
    expect(control(wrapper).attributes('type')).toBe('text')
    expect(toggle(wrapper).attributes()).toMatchObject({ 'aria-pressed': 'true', 'aria-label': 'Show password' })
    expect(wrapper.emitted('update:visible')).toEqual([[true]])
    expect(wrapper.emitted('visibleChange')![0]![1]).toMatchObject({ reason: 'toggle-press' })

    await toggle(wrapper).trigger('click')
    expect(control(wrapper).attributes('type')).toBe('password')
  })

  it('keeps it hidden when the change is canceled', async () => {
    const wrapper = await mountSuspended(PasswordInput, { props: { onVisibleChange: (_: boolean, details: { cancel: () => void }) => details.cancel() } })

    await toggle(wrapper).trigger('click')
    expect(control(wrapper).attributes('type')).toBe('password')
    expect(wrapper.emitted('update:visible')).toBeUndefined()
  })

  it('is shown and filled from a controller', async () => {
    const controller = createPasswordInputController()
    const wrapper = await mountSuspended(PasswordInput, { props: { controller } })

    controller.setValue('plum-kettle')
    controller.setVisible(true)
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')).toEqual([['plum-kettle']])
    expect(control(wrapper).attributes('type')).toBe('text')
    expect(wrapper.vm.controller).toBe(controller)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(PasswordInput, {
      props: { placeholder: 'Password', required: true, icon: 'i-lucide-lock' },
      attrs: { 'aria-label': 'Password' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = await mountSuspended(PasswordInput)
      await type(control(wrapper), 'hunter22')
      expect(wrapper.emitted('update:modelValue')).toEqual([['hunter22']])
      expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'input-change' })
    })

    test('change event', async () => {
      const wrapper = await mountSuspended(PasswordInput)
      await control(wrapper).trigger('change')
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('focus and blur events', async () => {
      const wrapper = await mountSuspended(PasswordInput)
      await control(wrapper).trigger('focus')
      await control(wrapper).trigger('blur')
      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focus' }]], blur: [[{ type: 'blur' }]] })
    })
  })

  it('empties on a native form reset without a default value', async () => {
    const state = reactive({ password: '' })
    const wrapper = await renderForm({ state, slotTemplate: '<UPasswordInput v-model="state.password" aria-label="Password" />' })
    // UI SDK hears the reset on the document
    document.body.appendChild(wrapper.element)

    await type(control(wrapper), 'hunter22')
    expect(state.password).toBe('hunter22')

    ;(wrapper.element as HTMLFormElement).reset()
    await new Promise(resolve => setTimeout(resolve, 10))
    await flushPromises()

    expect(state.password).toBe('')
    expect((control(wrapper).element as HTMLInputElement).value).toBe('')
    wrapper.unmount()
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[], eagerValidation?: boolean) {
      const wrapper = await renderForm({
        state: reactive({ value: '' }),
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== 'valid')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotTemplate: `
        <UField name="value" :eager-validation="eagerValidation">
          <UPasswordInput id="input" v-model="state.value" />
        </UField>
        `,
        slotVars: {
          eagerValidation
        }
      })
      return {
        wrapper,
        input: wrapper.find('#input')
      }
    }

    test('validate on blur works', async () => {
      const { input, wrapper } = await createForm(['blur'])

      await input.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await type(input, 'valid')
      await input.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on change works', async () => {
      const { input, wrapper } = await createForm(['change'])

      await type(input, 'invalid')
      await input.trigger('change')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await type(input, 'valid')
      await input.trigger('change')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { input, wrapper } = await createForm(['input'], true)

      await type(input, 'invalid')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await type(input, 'valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input without eager validation works', async () => {
      const { input, wrapper } = await createForm(['input'])

      await type(input, 'invalid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')

      await input.trigger('blur')

      await type(input, 'invalids')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await type(input, 'valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validates a value set from the controller', async () => {
      const { wrapper } = await createForm()
      await (wrapper.vm as any).submit()
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      ;(wrapper.findComponent(PasswordInput).vm as any).controller.setValue('valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })
  })
})
