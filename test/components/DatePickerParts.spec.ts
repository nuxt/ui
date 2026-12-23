import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UDatePicker from '../../src/runtime/components/DatePicker.vue'
import UCalendar from '../../src/runtime/components/Calendar.vue'
import { DatePicker, DatePickerInput, DatePickerTrigger, DatePickerContent, DatePickerPreset } from '../../src/runtime/parts/date-picker'
import { CalendarHeader, CalendarHeading, CalendarPrevious, CalendarNext, CalendarBody, CalendarGrid, CalendarWeekdays, CalendarWeekday, CalendarWeeks, CalendarDay } from '../../src/runtime/parts/calendar'

describe('DatePicker parts', () => {
  const grid = (offset = 0) => h(CalendarGrid, { offset }, () => [
    h(CalendarWeekdays, null, { default: ({ index }: { index: number }) => h(CalendarWeekday, { index }) }),
    h(CalendarWeeks, null, { default: ({ cell }: { cell: { date: string } }) => h(CalendarDay, { value: cell.date }) })
  ])

  // UI SDK's examples: the parts of Calendar in the content, on the picker's calendar
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(DatePicker, props.root, () => [
      h(DatePickerInput, { 'aria-label': 'Check in' }),
      h(DatePickerInput, { 'end': true, 'aria-label': 'Check out' }),
      h(DatePickerTrigger),
      h(DatePickerContent, () => [
        h(CalendarHeader, () => [h(CalendarPrevious), h(CalendarHeading), h(CalendarNext)]),
        h(CalendarBody, () => [grid(0), grid(1)]),
        h(DatePickerPreset, { value: ['2025-01-01', '2025-01-07'] }, () => 'First week')
      ])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the calendar parts in the content on the picker\'s calendar', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { mode: 'range', months: 2, defaultOpen: true, defaultValue: ['2025-01-10', '2025-01-14'] } } })

    expect(wrapper.find('[data-slot="calendar-heading"]').text()).toBe('January – February 2025')
    expect(wrapper.findAll('[data-slot="calendar-grid"]')).toHaveLength(2)
    expect(wrapper.findAll('[data-slot="calendar-day"][data-selected]').map(day => day.attributes('data-value'))).toEqual(['2025-01-10', '2025-01-11', '2025-01-12', '2025-01-13', '2025-01-14'])
  })

  it.each([
    ['the defaults', {}],
    ['a size and a color', { size: 'lg', color: 'error' }]
  ])('gives the calendar parts the classes UDatePicker gives its calendar, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultOpen: true, defaultMonth: '2025-01', ...variants } } })
    const picker = await mountSuspended(UDatePicker, { props: { defaultOpen: true, defaultMonth: '2025-01', ...variants } as any })

    for (const slot of ['calendar-header', 'calendar-heading', 'calendar-previous', 'calendar-next', 'calendar-body', 'calendar-grid', 'calendar-weekday', 'calendar-day']) {
      expect(classes(parts, slot), slot).toEqual(classes(picker, slot))
    }
    expect(classes(parts, 'date-picker-preset')).toEqual(classes(await mountSuspended(UDatePicker, { props: { defaultOpen: true, presets: [{ label: 'Today', value: '2025-01-01' }], ...variants } as any }), 'date-picker-preset'))
    // The content holds the variables of the calendar's root, like the size of a day
    expect(parts.find('[data-slot="date-picker-content"]').classes()).toEqual(expect.arrayContaining(picker.find('[data-slot="date-picker-calendar"]').classes().filter(name => name.startsWith('[--ui-'))))
  })

  it('turns the months and picks a range from the calendar parts', async () => {
    const values: unknown[] = []
    const wrapper = await mountSuspended(Composed, { props: { root: { 'mode': 'range', 'months': 2, 'defaultOpen': true, 'defaultMonth': '2025-01', 'onUpdate:value': (value: unknown) => values.push(value) } } })

    await wrapper.find('[data-slot="calendar-next"]').trigger('click')
    expect(wrapper.find('[data-slot="calendar-heading"]').text()).toBe('February – March 2025')

    await wrapper.find('[data-slot="calendar-day"][data-value="2025-03-03"]:not([data-outside])').trigger('click')
    await wrapper.find('[data-slot="calendar-day"][data-value="2025-03-07"]:not([data-outside])').trigger('click')

    expect(values).toEqual([['2025-03-03', '2025-03-07']])
    expect(wrapper.findAll('[data-slot="date-picker-input"]').map(input => (input.element as HTMLInputElement).value)).toEqual(['03/03/2025', '03/07/2025'])
  })

  it('lets a UCalendar in the content drive the picker', async () => {
    const values: unknown[] = []
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(DatePicker, { 'defaultOpen': true, 'defaultMonth': '2025-01', 'max': '2025-06-30', 'onUpdate:value': (value: unknown) => values.push(value) }, () => [
        h(DatePickerInput, { 'aria-label': 'Date' }),
        h(DatePickerContent, () => h(UCalendar))
      ])
    }))

    expect(wrapper.findAll('[data-slot="calendar-heading"]')).toHaveLength(1)

    await wrapper.find('[data-slot="calendar-next-year"]').trigger('click')
    expect(wrapper.find('[data-slot="calendar-heading"]').text()).toBe('June 2025')

    await wrapper.find('[data-slot="calendar-day"][data-value="2025-06-16"]').trigger('click')
    expect(values).toEqual(['2025-06-16'])
    expect((wrapper.find('[data-slot="date-picker-input"]').element as HTMLInputElement).value).toBe('06/16/2025')
  })

  it('renders a UCalendar in an empty content, at the picker\'s size', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(DatePicker, { defaultOpen: true, defaultMonth: '2025-01', size: 'xl' }, () => [
        h(DatePickerInput, { 'aria-label': 'Date' }),
        h(DatePickerContent)
      ])
    }))
    const picker = await mountSuspended(UDatePicker, { props: { defaultOpen: true, defaultMonth: '2025-01', size: 'xl' } })

    expect(wrapper.find('[data-slot="date-picker-calendar"]').exists()).toBe(true)
    for (const slot of ['date-picker-calendar', 'calendar-heading', 'calendar-day']) {
      expect(classes(wrapper, slot), slot).toEqual(classes(picker, slot))
    }
  })
})
