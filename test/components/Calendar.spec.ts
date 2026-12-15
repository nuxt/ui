import { describe, it, expect, vi, afterAll, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Calendar from '../../src/runtime/components/Calendar.vue'
import { createCalendarController } from '../../src/runtime/composables/createCalendarController'
import theme from '#build/ui/calendar'

describe('Calendar', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  vi.setSystemTime(new Date('2025-01-01T12:00:00'))

  afterAll(() => {
    vi.useRealTimers()
  })

  renderEach(Calendar, [
    // Props
    ['with modelValue', { props: { modelValue: '2025-01-01' } }],
    ['with default value', { props: { defaultValue: '2025-01-01' } }],
    ['with mode range', { props: { mode: 'range' } }],
    ['with mode range and modelValue', { props: { mode: 'range', modelValue: ['2025-01-01', '2025-01-02'] } }],
    ['with mode range and defaultValue', { props: { mode: 'range', defaultValue: ['2025-01-01', '2025-01-02'] } }],
    ['with mode multiple', { props: { mode: 'multiple', modelValue: ['2025-01-01', '2025-01-08'] } }],
    ['with month', { props: { month: '2025-06' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true } }],
    ['with unavailable', { props: { unavailable: { weekday: [0, 6] } } }],
    ['with min and max', { props: { min: '2025-01-10', max: '2025-01-20' } }],
    ['with weekStartsOn', { props: { weekStartsOn: 1 } }],
    ['with weekdayFormat', { props: { weekdayFormat: 'narrow' } }],
    ['with monthFormat', { props: { monthFormat: 'short' } }],
    ['with months', { props: { months: 2 } }],
    ['with fixedWeeks', { props: { fixedWeeks: true } }],
    ['without showOutsideDays', { props: { showOutsideDays: false } }],
    ['with nextYear', { props: { nextYear: { size: 'lg', color: 'primary' } } }],
    ['with nextMonth', { props: { nextMonth: { size: 'lg', color: 'primary' } } }],
    ['with prevYear', { props: { prevYear: { size: 'lg', color: 'primary' } } }],
    ['with prevMonth', { props: { prevMonth: { size: 'lg', color: 'primary' } } }],
    ['with weekNumbers', { props: { weekNumbers: true } }],
    ['with monthSelect', { props: { monthSelect: true } }],
    ['with monthSelect and yearSelect', { props: { monthSelect: true, yearSelect: true } }],
    ['without monthControls', { props: { monthControls: false } }],
    ['without yearControls', { props: { yearControls: false } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with variant ${variant}`, { props: { variant, defaultValue: '2025-01-15' } }]),
    ['with color neutral', { props: { color: 'neutral' } }],
    ['with class', { props: { class: 'max-w-sm' } }],
    ['with ui', { props: { ui: { header: 'gap-4', day: 'rounded-md' } } }],
    // Slots
    ['with heading slot', { slots: { heading: ({ label }: { label: string }) => `Heading ${label}` } }],
    ['with day slot', { slots: { day: ({ date }: { date: string }) => date.slice(8) } }],
    ['with weekday slot', { slots: { weekday: ({ name }: { name: string }) => name } }]
  ])

  describe('emits', () => {
    test('update:modelValue and valueChange on a day press', async () => {
      const wrapper = await mountSuspended(Calendar, { props: { month: '2025-01' } })

      await wrapper.get('[data-value="2025-01-15"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([['2025-01-15']])
      expect(wrapper.emitted('valueChange')![0]![0]).toBe('2025-01-15')
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('item-press')
    })

    test('update:modelValue with both ends of a range', async () => {
      const wrapper = await mountSuspended(Calendar, { props: { mode: 'range', month: '2025-01' } })

      await wrapper.get('[data-value="2025-01-10"]').trigger('click')
      expect(wrapper.emitted('anchorChange')![0]![0]).toBe('2025-01-10')
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      await wrapper.get('[data-value="2025-01-20"]').trigger('click')
      expect(wrapper.emitted('update:modelValue')).toEqual([[['2025-01-10', '2025-01-20']]])
    })

    test('a canceled valueChange keeps the value', async () => {
      const wrapper = await mountSuspended(Calendar, { props: { month: '2025-01', onValueChange: (_: unknown, details: { cancel: () => void }) => details.cancel() } })

      await wrapper.get('[data-value="2025-01-15"]').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.find('[data-selected]').exists()).toBe(false)
    })

    test('update:month on the next month button', async () => {
      const wrapper = await mountSuspended(Calendar, { props: { defaultMonth: '2025-01' } })

      await wrapper.get('[data-slot="calendar-next"]').trigger('click')

      expect(wrapper.emitted('update:month')).toEqual([['2025-02']])
      expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('February 2025')
    })

    test('a month button runs its onClick and still turns the month', async () => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(Calendar, { props: { defaultMonth: '2025-01', nextMonth: { onClick }, prevMonth: { onClick } } })

      await wrapper.get('[data-slot="calendar-next"]').trigger('click')
      await wrapper.get('[data-slot="calendar-next"]').trigger('click')
      await wrapper.get('[data-slot="calendar-previous"]').trigger('click')

      expect(onClick).toHaveBeenCalledTimes(3)
      expect(wrapper.emitted('update:month')).toEqual([['2025-02'], ['2025-03'], ['2025-02']])
    })
  })

  describe('year controls', () => {
    test('turn a year', async () => {
      const wrapper = await mountSuspended(Calendar, { props: { defaultMonth: '2025-03' } })

      await wrapper.get('[data-slot="calendar-next-year"]').trigger('click')
      expect(wrapper.emitted('update:month')).toEqual([['2026-03']])
      expect((wrapper.emitted('monthChange')![0]![1] as any).reason).toBe('next-press')

      await wrapper.get('[data-slot="calendar-prev-year"]').trigger('click')
      expect(wrapper.emitted('update:month')!.at(-1)).toEqual(['2025-03'])
    })

    test('stop at the months of min and max', async () => {
      const wrapper = await mountSuspended(Calendar, { props: { defaultMonth: '2025-03', min: '2024-06-15', max: '2025-08-01' } })

      await wrapper.get('[data-slot="calendar-prev-year"]').trigger('click')
      expect(wrapper.emitted('update:month')).toEqual([['2024-06']])
      expect(wrapper.get('[data-slot="calendar-prev-year"]').attributes('disabled')).toBeDefined()

      await wrapper.get('[data-slot="calendar-next-year"]').trigger('click')
      expect(wrapper.emitted('update:month')!.at(-1)).toEqual(['2025-06'])
      await wrapper.get('[data-slot="calendar-next-year"]').trigger('click')
      expect(wrapper.emitted('update:month')!.at(-1)).toEqual(['2025-08'])
      expect(wrapper.get('[data-slot="calendar-next-year"]').attributes('disabled')).toBeDefined()
    })
  })

  test('numbers each week after the ISO week of its Thursday', async () => {
    const wrapper = await mountSuspended(Calendar, { props: { month: '2025-01', weekNumbers: true } })

    expect(wrapper.findAll('[data-slot="calendar-week-number"]').map(cell => cell.text())).toEqual(['1', '2', '3', '4', '5'])
  })

  test('names the buttons and the selects in the locale', async () => {
    const wrapper = await mountSuspended(Calendar, { props: { monthSelect: true, yearSelect: true } })

    expect(wrapper.get('[data-slot="calendar-previous"]').attributes('aria-label')).toBe('Previous month')
    expect(wrapper.get('[data-slot="calendar-next"]').attributes('aria-label')).toBe('Next month')
    expect(wrapper.get('[data-slot="calendar-prev-year"]').attributes('aria-label')).toBe('Previous year')
    expect(wrapper.get('[data-slot="calendar-month-select"]').attributes('aria-label')).toBe('Month picker')
    expect(wrapper.get('[data-slot="calendar-year-select"]').attributes('aria-label')).toBe('Year picker')
  })

  test('drives the calendar from a controller', async () => {
    const controller = createCalendarController()
    const wrapper = await mountSuspended(Calendar, { props: { controller, defaultMonth: '2025-01' } })

    controller.setMonth('2025-07')
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('July 2025')

    controller.setValue('2025-07-04')
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([['2025-07-04']])
    expect((wrapper.vm as any).controller).toBe(controller)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Calendar, {
      props: {
        mode: 'range',
        modelValue: ['2025-01-01', '2025-01-05'],
        months: 2,
        weekNumbers: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
