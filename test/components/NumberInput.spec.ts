import { reactive } from 'vue'
import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises } from '@vue/test-utils'
import NumberInput from '../../src/runtime/components/NumberInput.vue'
import { createNumberInputController } from '../../src/runtime/composables/createNumberInputController'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/number-input'

describe('NumberInput', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  renderEach(NumberInput, [
    // Props
    ['with name', { props: { name: 'name' } }],
    ['with placeholder', { props: { placeholder: 'Number...' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with required', { props: { required: true } }],
    ['with orientation vertical', { props: { orientation: 'vertical' } }],
    ['with incrementIcon', { props: { incrementIcon: 'i-lucide-arrow-left' } }],
    ['with decrementIcon', { props: { decrementIcon: 'i-lucide-arrow-right' } }],
    ['without increment', { props: { increment: false } }],
    ['without increment vertical', { props: { increment: false, orientation: 'vertical' } }],
    ['without decrement', { props: { decrement: false } }],
    ['without decrement vertical', { props: { decrement: false, orientation: 'vertical' } }],
    ['without increment and decrement', { props: { increment: false, decrement: false } }],
    ['without increment and decrement vertical', { props: { increment: false, decrement: false, orientation: 'vertical' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true } }]),
    ['with min and max', { props: { min: 0, max: 10, defaultValue: 10 } }],
    ['with readOnly', { props: { readOnly: true, defaultValue: 5 } }],
    ['with format', { props: { defaultValue: 0.25, format: { style: 'percent' } } }],
    ['with locale', { props: { defaultValue: 1234.5, locale: 'de-DE' } }],
    ['with incrementDisabled', { props: { incrementDisabled: true } }],
    ['with increment button props', { props: { increment: { color: 'primary', variant: 'soft' } } }],
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with .optional modifier', { props: { modelModifiers: { optional: true } } }, { input: '', expected: undefined }],
    ['with class', { props: { class: 'absolute' } }],
    ['with ui', { props: { ui: { root: 'w-full', group: 'rounded-full', control: 'font-mono', increment: 'rounded-full' } } }],
    // Slots
    ['with increment slot', { slots: { increment: () => '+' } }],
    ['with decrement slot', { slots: { decrement: () => '-' } }],
    ['with leading slot', { slots: { leading: () => '$' } }],
    ['with trailing slot', { slots: { trailing: () => 'px' } }],
    ['with leading and trailing slots vertical', { props: { orientation: 'vertical' }, slots: { leading: () => '$', trailing: () => 'px' } }]
  ])

  const control = (wrapper: { find: (selector: string) => any }) => wrapper.find('[data-slot="number-input-control"]')
  const press = async (button: any) => {
    await button.trigger('pointerdown', { button: 0, pointerType: 'mouse' })
    await button.trigger('pointerup', { button: 0, pointerType: 'mouse' })
    await flushPromises()
  }

  it('renders the parts of UI SDK', async () => {
    const wrapper = await mountSuspended(NumberInput, { props: { name: 'amount', defaultValue: 5 } })

    expect(wrapper.find('[data-slot="number-input"] > [data-slot="number-input-group"][role="group"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="number-input"] > [data-slot="number-input-hidden-input"]').attributes()).toMatchObject({ type: 'hidden', name: 'amount', value: '5' })
    expect(control(wrapper).attributes('id')).toBe(wrapper.find('[data-slot="number-input-increment"]').attributes('aria-controls'))
  })

  it.each([['increment', 6], ['decrement', 4]] as const)('steps with the %s button', async (step, expected) => {
    // The release that commits the value is listened to on the document
    const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 5 }, attachTo: document.body })

    await press(wrapper.find(`[data-slot="number-input-${step}"]`))
    expect(wrapper.emitted('update:modelValue')).toEqual([[expected]])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: `${step}-press` })
    expect(wrapper.emitted('valueCommit')).toHaveLength(1)
    expect(wrapper.emitted('change')).toHaveLength(1)

    wrapper.unmount()
  })

  it('steps with the keyboard, by largeStep with Shift', async () => {
    const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 4, step: 2, largeStep: 10 } })

    await control(wrapper).trigger('keydown', { key: 'ArrowUp' })
    await control(wrapper).trigger('keydown', { key: 'ArrowUp', shiftKey: true })
    await control(wrapper).trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[6], [16], [14]])
  })

  it('disables the button at a bound', async () => {
    const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 10, max: 10 } })
    const increment = wrapper.find('[data-slot="number-input-increment"]')

    expect(increment.attributes()).toMatchObject({ 'data-at-bound': '', 'disabled': '' })
    await press(increment)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('formats the value with format and locale', async () => {
    const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 1234.5, format: { style: 'currency', currency: 'EUR' }, locale: 'de-DE' } })

    expect((control(wrapper).element as HTMLInputElement).value.replace(/\s/g, ' ')).toBe('1.234,50 €')
  })

  it('steps on the wheel only with wheel', async () => {
    const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 5 }, attachTo: document.body })
    ;(control(wrapper).element as HTMLInputElement).focus()
    await control(wrapper).trigger('wheel', { deltaY: -100 })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()

    const wheel = await mountSuspended(NumberInput, { props: { defaultValue: 5, wheel: true }, attachTo: document.body })
    ;(control(wheel).element as HTMLInputElement).focus()
    await control(wheel).trigger('wheel', { deltaY: -100 })
    expect(wheel.emitted('update:modelValue')).toEqual([[6]])
    wheel.unmount()
  })

  it('keeps its value when the change is canceled', async () => {
    const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 5, onValueChange: (_: number | null, details: { cancel: () => void }) => details.cancel() } })

    await press(wrapper.find('[data-slot="number-input-increment"]'))
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect((control(wrapper).element as HTMLInputElement).value).toBe('5')
  })

  it('is stepped from a controller', async () => {
    const controller = createNumberInputController()
    const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 5, largeStep: 10, controller } })

    controller.increment({ large: true })
    await flushPromises()
    expect(controller.getValue()).toBe(15)
    controller.setValue(2)
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')).toEqual([[15], [2]])
    expect(wrapper.vm.controller).toBe(controller)
  })

  it('passes the state of the button to the step slots', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: { defaultValue: 10, max: 10 },
      slots: { increment: ({ atBound }: any) => `at bound: ${atBound}` }
    })
    const increment = wrapper.find('[data-slot="number-input-increment"]')

    expect(increment.element.tagName).toBe('BUTTON')
    expect(increment.text()).toBe('at bound: true')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        placeholder: 'Enter a number',
        required: true,
        incrementIcon: 'i-lucide-plus',
        decrementIcon: 'i-lucide-minus'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue event as a typed number becomes valid', async () => {
      const wrapper = await mountSuspended(NumberInput)
      await control(wrapper).setValue('12')
      expect(wrapper.emitted('update:modelValue')).toEqual([[12]])
      expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'input-change' })
      expect(wrapper.emitted('change')).toBeUndefined()
    })

    test('change event on commit', async () => {
      const wrapper = await mountSuspended(NumberInput)
      await control(wrapper).setValue('12')
      await control(wrapper).trigger('keydown', { key: 'Enter' })
      expect(wrapper.emitted('valueCommit')).toHaveLength(1)
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('emits undefined when cleared with .optional modifier', async () => {
      const wrapper = await mountSuspended(NumberInput, { props: { defaultValue: 5, modelModifiers: { optional: true } } })

      await control(wrapper).setValue('')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')).toEqual([[undefined]])
    })

    test('stays controlled when a .optional model goes back to undefined', async () => {
      const state = reactive<{ value?: number }>({ value: 5 })
      const wrapper = await mountSuspended({
        components: { NumberInput },
        setup: () => ({ state }),
        template: '<NumberInput v-model.optional="state.value" />'
      })
      const input = () => wrapper.find('[data-slot="number-input-control"]').element as HTMLInputElement

      state.value = undefined
      await flushPromises()
      expect(input().value).toBe('')

      state.value = 8
      await flushPromises()
      expect(input().value).toBe('8')
    })

    test('blur event', async () => {
      const wrapper = await mountSuspended(NumberInput)
      await control(wrapper).trigger('blur')
      expect(wrapper.emitted()).toMatchObject({ blur: [[{ type: 'blur' }]] })
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        state: reactive({ value: 0 }),
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== 1)
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotTemplate: `
        <UField name="value">
          <UNumberInput id="input" v-model="state.value" />
        </UField>
        `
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

      await input.setValue('1')
      await input.trigger('blur')
      await flushPromises()
      expect(wrapper.html()).not.toContain('Error message')
    })

    test('validate on change works', async () => {
      const { input, wrapper } = await createForm(['change'])

      await input.setValue('2')
      await input.trigger('keydown', { key: 'Enter' })
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('1')
      await input.trigger('keydown', { key: 'Enter' })
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { input, wrapper } = await createForm(['input'])

      await input.setValue('10')
      await flushPromises()
      expect(wrapper.html()).toContain('Error message')

      await input.setValue('1')
      await flushPromises()
      expect(wrapper.html()).not.toContain('Error message')
    })
  })
})
