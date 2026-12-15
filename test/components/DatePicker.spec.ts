import { describe, it, expect, vi, afterAll, afterEach, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import DatePicker from '../../src/runtime/components/DatePicker.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/date-picker'

describe('DatePicker', () => {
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

  renderEach(DatePicker, [
    // Props
    ['with modelValue', { props: { modelValue: '2025-01-15' } }],
    ['with default value', { props: { defaultValue: '2025-01-15' } }],
    ['with mode range', { props: { mode: 'range', defaultValue: ['2025-01-10', '2025-01-20'] } }],
    ['with placeholder', { props: { placeholder: 'Pick a date' } }],
    ['with locale', { props: { locale: 'de-DE', defaultValue: '2025-01-15' } }],
    ['with open', { props: { open: true, defaultValue: '2025-01-15' } }],
    ['with open and mode range', { props: { open: true, mode: 'range', months: 2, defaultValue: ['2025-01-10', '2025-02-05'] } }],
    ['with open and presets', { props: { open: true, presets: [{ label: 'Today', value: '2025-01-01' }, { label: 'Tomorrow', value: '2025-01-02' }] } }],
    ['with open and calendar', { props: { open: true, calendar: { monthSelect: true, yearSelect: true, weekNumbers: true } } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true } }],
    ['with required', { props: { required: true } }],
    ['with name', { props: { name: 'date', defaultValue: '2025-01-15' } }],
    ['with min and max', { props: { min: '2025-01-10', max: '2025-01-20', open: true } }],
    ['with unavailable', { props: { unavailable: { weekday: [0, 6] }, open: true } }],
    ['with icon', { props: { icon: 'i-lucide-search' } }],
    ['with avatar', { props: { avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading', { props: { loading: true } }],
    ['without trigger', { props: { trigger: false } }],
    ['with trigger', { props: { trigger: { color: 'primary', variant: 'soft' } } }],
    ['with triggerIcon', { props: { triggerIcon: 'i-lucide-calendar-days' } }],
    ['with clear', { props: { clear: true, defaultValue: '2025-01-15' } }],
    ['with clearIcon', { props: { clear: true, clearIcon: 'i-lucide-trash', defaultValue: '2025-01-15' } }],
    ['with separatorIcon', { props: { mode: 'range', separatorIcon: 'i-lucide-arrow-right' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant, defaultValue: '2025-01-15' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true, defaultValue: '2025-01-15' } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { class: 'max-w-sm' } }],
    ['with ui', { props: { ui: { input: 'font-mono' } } }],
    // Slots
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }],
    ['with day slot', { props: { open: true }, slots: { day: ({ label }: any) => `(${label})` } }]
  ])

  test('names the trigger and the content in the locale, with the date it holds', async () => {
    const wrapper = await mountSuspended(DatePicker, { props: { defaultValue: '2025-01-15' } })

    expect(wrapper.find('[data-slot="date-picker-trigger"]').attributes('aria-label')).toBe('Choose date, Wednesday, January 15, 2025')
    expect(wrapper.find('[data-slot="date-picker-input"]').attributes('placeholder')).toBe('MM/DD/YYYY')
  })

  describe('emits', () => {
    test('update:modelValue, valueChange and update:open when a day is picked', async () => {
      const wrapper = await mountSuspended(DatePicker, { props: { defaultOpen: true, defaultMonth: '2025-01' } })

      await wrapper.find('[data-slot="calendar-day"][data-value="2025-01-16"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([['2025-01-16']])
      expect(wrapper.emitted('valueChange')![0]).toMatchObject(['2025-01-16', { reason: 'item-press' }])
      expect(wrapper.emitted('update:open')).toEqual([[false]])
      expect((wrapper.find('[data-slot="date-picker-input"]').element as HTMLInputElement).value).toBe('01/16/2025')
    })

    test('a range takes both ends before it closes', async () => {
      const wrapper = await mountSuspended(DatePicker, { props: { mode: 'range', defaultOpen: true, defaultMonth: '2025-01' } })

      await wrapper.find('[data-slot="calendar-day"][data-value="2025-01-10"]').trigger('click')
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      await wrapper.find('[data-slot="calendar-day"][data-value="2025-01-20"]').trigger('click')
      expect(wrapper.emitted('update:modelValue')).toEqual([[['2025-01-10', '2025-01-20']]])
      expect(wrapper.emitted('update:open')).toEqual([[false]])
    })

    test('a preset selects its value', async () => {
      const wrapper = await mountSuspended(DatePicker, { props: { defaultOpen: true, presets: [{ label: 'Tomorrow', value: '2025-01-02' }] } })

      await wrapper.find('[data-slot="date-picker-preset"]').trigger('click')

      expect(wrapper.emitted('valueChange')![0]).toMatchObject(['2025-01-02', { reason: 'preset-press' }])
      expect(wrapper.emitted('update:modelValue')).toEqual([['2025-01-02']])
    })

    test('the clear button clears the value', async () => {
      const wrapper = await mountSuspended(DatePicker, { props: { clear: true, defaultValue: '2025-01-15' } })

      await wrapper.find('[data-slot="date-picker-clear"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
      expect(wrapper.find('[data-slot="date-picker-clear"]').exists()).toBe(false)
    })

    test('the clear and trigger buttons run their onClick too', async () => {
      const onClear = vi.fn()
      const onTrigger = vi.fn()
      const wrapper = await mountSuspended(DatePicker, { props: { clear: { onClick: onClear }, trigger: { onClick: onTrigger }, defaultValue: '2025-01-15' } })

      await wrapper.find('[data-slot="date-picker-trigger"]').trigger('click')
      expect(onTrigger).toHaveBeenCalledOnce()
      expect(wrapper.emitted('update:open')).toEqual([[true]])

      await wrapper.find('[data-slot="date-picker-clear"]').trigger('click')
      expect(onClear).toHaveBeenCalledOnce()
      expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
    })

    test('the trigger opens the calendar on the month of the value', async () => {
      const wrapper = await mountSuspended(DatePicker, { props: { defaultValue: '2025-03-15' } })

      await wrapper.find('[data-slot="date-picker-trigger"]').trigger('click')

      expect(wrapper.emitted('update:open')).toEqual([[true]])
      expect(wrapper.find('[data-slot="calendar-heading"]').text()).toBe('March 2025')
    })

    test('the year buttons of the calendar turn the picker\'s months', async () => {
      const wrapper = await mountSuspended(DatePicker, { props: { defaultOpen: true, defaultMonth: '2025-01', max: '2025-06-30' } })

      await wrapper.find('[data-slot="calendar-next-year"]').trigger('click')

      expect(wrapper.emitted('update:month')).toEqual([['2025-06']])
      expect(wrapper.find('[data-slot="calendar-heading"]').text()).toBe('June 2025')
      expect(wrapper.find('[data-slot="calendar-next-year"]').attributes()).toHaveProperty('disabled')
    })

    test('focus and blur events when focus enters and leaves the picker', async () => {
      const wrapper = await mountSuspended(DatePicker)
      const input = wrapper.find('[data-slot="date-picker-input"]')
      const trigger = wrapper.find('[data-slot="date-picker-trigger"]')

      // Vue skips native events stamped at the exact time their listener was attached
      vi.setSystemTime(new Date(date.getTime() + 1000))

      input.element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: null }))
      input.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: trigger.element }))
      trigger.element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: input.element }))
      trigger.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))

      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focusin' }]], blur: [[{ type: 'focusout' }]] })
    })
  })

  test('a controller sets the value and opens the picker', async () => {
    const wrapper = await mountSuspended(DatePicker)
    const { controller } = wrapper.vm as any

    controller.setValue('2025-12-25')
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')).toEqual([['2025-12-25']])

    controller.open()
    await flushPromises()
    expect(wrapper.emitted('update:open')).toEqual([[true]])
    expect(wrapper.find('[data-slot="calendar-heading"]').text()).toBe('December 2025')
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
          <UDatePicker id="input" v-model="state.value" />
        </UField>
        `
      })

      const picker = wrapper.findComponent(DatePicker)
      const input = wrapper.find('[data-slot="date-picker-input"]')

      // Vue skips native events stamped at the exact time their listener was attached
      vi.setSystemTime(new Date(date.getTime() + 1000))

      return { wrapper, picker, input }
    }

    test('validate on blur works', async () => {
      const { wrapper, picker, input } = await createForm(['blur'])

      input.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      ;(picker.vm as any).controller.setValue('2025-01-01')
      input.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on change works', async () => {
      const { wrapper, picker } = await createForm(['change'])

      ;(picker.vm as any).controller.setValue('2025-01-01')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')

      ;(picker.vm as any).controller.clear()
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(DatePicker, {
      props: { modelValue: '2025-01-01', open: true, clear: true },
      attrs: { 'aria-label': 'Date' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
