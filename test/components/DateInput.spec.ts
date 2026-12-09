import { describe, it, expect, vi, afterAll, afterEach, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import DateInput from '../../src/runtime/components/DateInput.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/date-input'

describe('DateInput', () => {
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

  renderEach(DateInput, [
    // Props
    ['with modelValue', { props: { modelValue: '2025-01-01' } }],
    ['with default value', { props: { defaultValue: '2025-01-01' } }],
    ['with granularity minute', { props: { granularity: 'minute', defaultValue: '2025-01-01T14:30' } }],
    ['with hour cycle 24', { props: { granularity: 'minute', hourCycle: 24, defaultValue: '2025-01-01T14:30' } }],
    ['with locale', { props: { locale: 'de-DE', defaultValue: '2025-01-01' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true } }],
    ['with required', { props: { required: true } }],
    ['with name', { props: { name: 'date' } }],
    ['with unavailable', { props: { unavailable: { weekday: [3] }, defaultValue: '2025-01-01' } }],
    ['with min', { props: { min: '2025-01-02', defaultValue: '2025-01-01' } }],
    ['with max', { props: { max: '2024-12-31', defaultValue: '2025-01-01' } }],
    ['with icon', { props: { icon: 'i-lucide-calendar' } }],
    ['with leadingIcon', { props: { leadingIcon: 'i-lucide-arrow-left' } }],
    ['with trailingIcon', { props: { trailingIcon: 'i-lucide-arrow-right' } }],
    ['with avatar', { props: { avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading', { props: { loading: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant, defaultValue: '2025-01-15' } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true, defaultValue: '2025-01-15' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral', defaultValue: '2025-01-15' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true, defaultValue: '2025-01-15' } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { class: 'max-w-sm' } }],
    ['with ui', { props: { ui: { segment: 'rounded-none' } } }],
    // Slots
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }]
  ])

  test('renders a spinbutton for each unit, in the order of the locale', async () => {
    const en = await mountSuspended(DateInput, { props: { defaultValue: '2025-01-15' } })
    expect(en.findAll('[role="spinbutton"]').map(segment => segment.attributes('data-type'))).toEqual(['month', 'day', 'year'])

    const de = await mountSuspended(DateInput, { props: { locale: 'de-DE', defaultValue: '2025-01-15' } })
    expect(de.findAll('[role="spinbutton"]').map(segment => segment.attributes('data-type'))).toEqual(['day', 'month', 'year'])
  })

  test('submits the ISO date with a hidden input', async () => {
    const wrapper = await mountSuspended(DateInput, { props: { name: 'date', defaultValue: '2025-01-15' } })

    expect(wrapper.find('input[type="hidden"]').attributes()).toMatchObject({ name: 'date', value: '2025-01-15' })
  })

  describe('emits', () => {
    test('update:modelValue and valueChange when a segment steps', async () => {
      const wrapper = await mountSuspended(DateInput, { props: { defaultValue: '2025-01-15' } })

      await wrapper.find('[data-type="day"]').trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:modelValue')).toEqual([['2025-01-16']])
      expect(wrapper.emitted('valueChange')![0]).toMatchObject(['2025-01-16', { reason: 'step-key' }])
      expect(wrapper.emitted('change')).toHaveLength(1)
    })

    test('a canceled valueChange keeps the value', async () => {
      const wrapper = await mountSuspended(DateInput, {
        props: { defaultValue: '2025-01-15', onValueChange: (_: string | null, details: any) => details.cancel() }
      })

      await wrapper.find('[data-type="day"]').trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect((wrapper.find('[data-type="day"]').element as HTMLInputElement).value).toBe('15')
    })

    test('focus and blur events when focus enters and leaves the field, not between segments', async () => {
      const wrapper = await mountSuspended(DateInput)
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

  test('a controller sets, clears and focuses the date', async () => {
    const wrapper = await mountSuspended(DateInput, { attachTo: document.body })
    const { controller } = wrapper.vm as any

    controller.setValue('2025-12-25')
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')).toEqual([['2025-12-25']])
    expect(wrapper.findAll('[role="spinbutton"]').map(segment => (segment.element as HTMLInputElement).value)).toEqual(['12', '25', '2025'])

    controller.focus('year')
    expect(document.activeElement).toBe(wrapper.find('[data-type="year"]').element)

    controller.clear()
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([null])

    wrapper.unmount()
  })

  test('a date out of range or unavailable is invalid', async () => {
    const wrapper = await mountSuspended(DateInput, { props: { max: '2024-12-31', defaultValue: '2025-01-01' } })

    expect(wrapper.find('[data-slot="date-input"]').attributes()).toHaveProperty('data-invalid')
    expect(wrapper.find('[data-type="year"]').attributes('aria-invalid')).toBe('true')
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
          <UDateInput id="input" v-model="state.value" />
        </UField>
        `
      })

      const input = wrapper.findComponent(DateInput)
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

      ;(input.vm as any).controller.setValue('2025-01-01')
      last.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on change works', async () => {
      const { wrapper, input } = await createForm(['change'])

      ;(input.vm as any).controller.setValue('2025-01-01')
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
    const wrapper = await mountSuspended(DateInput, {
      props: { modelValue: '2025-01-01' },
      attrs: { 'aria-label': 'Date' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
