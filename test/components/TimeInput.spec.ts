import { describe, it, expect, vi, afterAll, afterEach, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import TimeInput from '../../src/runtime/components/TimeInput.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/time-input'

describe('TimeInput', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any
  const date = new Date('2025-01-01T12:00:00')

  vi.setSystemTime(date)

  afterEach(() => {
    vi.setSystemTime(date)
  })

  afterAll(() => {
    vi.useRealTimers()
  })

  renderEach(TimeInput, [
    // Props
    ['with modelValue', { props: { modelValue: '12:30' } }],
    ['with default value', { props: { defaultValue: '12:30' } }],
    ['with granularity second', { props: { granularity: 'second', defaultValue: '12:30:15' } }],
    ['with granularity hour', { props: { granularity: 'hour', defaultValue: '12:00' } }],
    ['with hour cycle 24', { props: { hourCycle: 24, defaultValue: '14:30' } }],
    ['with hour cycle 12', { props: { hourCycle: 12, defaultValue: '14:30' } }],
    ['with locale', { props: { locale: 'de-DE', defaultValue: '14:30' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true } }],
    ['with required', { props: { required: true } }],
    ['with name', { props: { name: 'date' } }],
    ['with min', { props: { min: '13:00', defaultValue: '12:30' } }],
    ['with max', { props: { max: '12:00', defaultValue: '12:30' } }],
    ['with icon', { props: { icon: 'i-lucide-clock' } }],
    ['with leadingIcon', { props: { leadingIcon: 'i-lucide-arrow-left' } }],
    ['with trailingIcon', { props: { trailingIcon: 'i-lucide-arrow-right' } }],
    ['with avatar', { props: { avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading', { props: { loading: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant, defaultValue: '12:30' } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true, defaultValue: '12:30' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral', defaultValue: '12:30' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true, defaultValue: '12:30' } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { class: 'max-w-sm' } }],
    ['with ui', { props: { ui: { segment: 'rounded-none' } } }],
    // Slots
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }]
  ])

  test('renders a spinbutton for each unit, with the clock of the locale', async () => {
    const en = await mountSuspended(TimeInput, { props: { defaultValue: '14:30' } })
    expect(en.findAll('[role="spinbutton"]').map(segment => segment.attributes('data-type'))).toEqual(['hour', 'minute', 'dayPeriod'])

    const de = await mountSuspended(TimeInput, { props: { locale: 'de-DE', defaultValue: '14:30' } })
    expect(de.findAll('[role="spinbutton"]').map(segment => segment.attributes('data-type'))).toEqual(['hour', 'minute'])
  })

  test('submits the time with a hidden input', async () => {
    const wrapper = await mountSuspended(TimeInput, { props: { name: 'time', defaultValue: '14:30' } })

    expect(wrapper.find('input[type="hidden"]').attributes()).toMatchObject({ name: 'time', value: '14:30' })
  })

  describe('emits', () => {
    test('update:modelValue and valueChange when a segment steps', async () => {
      const wrapper = await mountSuspended(TimeInput, { props: { defaultValue: '14:30' } })

      await wrapper.find('[data-type="minute"]').trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:modelValue')).toEqual([['14:31']])
      expect(wrapper.emitted('valueChange')![0]).toMatchObject(['14:31', { reason: 'step-key' }])
      expect(wrapper.emitted('change')).toHaveLength(1)
    })

    test('a canceled valueChange keeps the value', async () => {
      const wrapper = await mountSuspended(TimeInput, {
        props: { defaultValue: '14:30', onValueChange: (_: string | null, details: any) => details.cancel() }
      })

      await wrapper.find('[data-type="minute"]').trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect((wrapper.find('[data-type="minute"]').element as HTMLInputElement).value).toBe('30')
    })

    test('focus and blur events when focus enters and leaves the field, not between segments', async () => {
      const wrapper = await mountSuspended(TimeInput)
      const [first, second] = wrapper.findAll('[role="spinbutton"]')

      // Vue skips native events stamped at the exact time their listener was attached
      vi.setSystemTime(new Date(date.getTime() + 1000))

      first!.element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: null }))
      first!.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: second!.element }))
      second!.element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: first!.element }))
      second!.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))

      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focusin' }]], blur: [[{ type: 'focusout' }]] })
    })
  })

  test('a controller sets, clears and focuses the time', async () => {
    const wrapper = await mountSuspended(TimeInput, { attachTo: document.body })
    const { controller } = wrapper.vm as any

    controller.setValue('09:05')
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')).toEqual([['09:05']])
    expect(wrapper.findAll('[role="spinbutton"]').map(segment => (segment.element as HTMLInputElement).value)).toEqual(['09', '05', 'AM'])

    controller.focus('minute')
    expect(document.activeElement).toBe(wrapper.find('[data-type="minute"]').element)

    controller.clear()
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([null])

    wrapper.unmount()
  })

  test('a time out of range is invalid', async () => {
    const wrapper = await mountSuspended(TimeInput, { props: { max: '12:00', defaultValue: '12:30' } })

    expect(wrapper.find('[data-slot="time-input"]').attributes()).toHaveProperty('data-invalid')
    expect(wrapper.find('[data-type="hour"]').attributes('aria-invalid')).toBe('true')
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (!state.value) {
              return [{ name: 'value', message: 'Error message' }]
            }
            return []
          }
        },
        slotTemplate: `
        <UField name="value">
          <UTimeInput id="input" v-model="state.value" />
        </UField>
        `
      })

      const input = wrapper.findComponent(TimeInput)
      const segments = wrapper.findAll('[role="spinbutton"]')

      // Vue skips native events stamped at the exact time their listener was attached
      vi.setSystemTime(new Date(date.getTime() + 1000))

      return { wrapper, input, segments }
    }

    test('validate on blur works', async () => {
      const { wrapper, input, segments } = await createForm(['blur'])
      const last = segments[segments.length - 1]!

      last.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      ;(input.vm as any).controller.setValue('12:30')
      last.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on change works', async () => {
      const { wrapper, input } = await createForm(['change'])

      ;(input.vm as any).controller.setValue('12:30')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')

      ;(input.vm as any).controller.clear()
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')
    })

    test('validate on blur ignores focus moving between segments', async () => {
      const { wrapper, segments } = await createForm(['blur'])
      const [first, second] = segments

      first!.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: second!.element }))
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(TimeInput, {
      props: { modelValue: '12:30' },
      attrs: { 'aria-label': 'Time' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
