import { calendar } from '@ui-sdk/core/calendar'
import { Calendar as Root, CalendarPrevious as Previous, CalendarNext as Next, CalendarHeading as Heading, CalendarMonthSelect as MonthSelect, CalendarYearSelect as YearSelect, CalendarGrid as Grid, CalendarWeekdays as Weekdays, CalendarWeekday as Weekday, CalendarWeeks as Weeks, CalendarDay as Day } from '@ui-sdk/vue/calendar'
import theme from '../theme/calendar'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// A step: a neutral ghost button of the calendar's size with its chevron, named for screen readers unless it has content
function stepDefaults(step: 'previous' | 'next'): ButtonDefaults {
  return (slots, attrs, variants) => {
    const { dir, t } = useLocale()
    const appConfig = useThemeConfig()

    return () => {
      const rtl = dir.value === 'rtl'
      const icon = step === 'previous'
        ? (rtl ? appConfig.ui.icons.chevronRight : appConfig.ui.icons.chevronLeft)
        : (rtl ? appConfig.ui.icons.chevronLeft : appConfig.ui.icons.chevronRight)

      return { color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': icon, 'aria-label': t(`calendar.${step === 'previous' ? 'prevMonth' : 'nextMonth'}`) }) }
    }
  }
}

type Parts = StyledParts<typeof theme, 'calendar', {
  root: typeof Root
  previous: typeof Previous
  next: typeof Next
  heading: typeof Heading
  monthSelect: typeof MonthSelect
  yearSelect: typeof YearSelect
  grid: typeof Grid
  weekdays: [typeof Weekdays, 'thead']
  weekday: typeof Weekday
  weeks: [typeof Weeks, 'tbody']
  day: typeof Day
}, {
  header: 'div'
  selects: 'div'
  body: 'div'
  weekNumber: 'th'
}, never, {
  previous: typeof UButton
  next: typeof UButton
}>

const parts: Parts = styledParts('calendar', theme, {
  root: Root,
  previous: Previous,
  next: Next,
  heading: Heading,
  monthSelect: MonthSelect,
  yearSelect: YearSelect,
  grid: Grid,
  weekdays: [Weekdays, 'thead'],
  weekday: Weekday,
  weeks: [Weeks, 'tbody'],
  day: Day
}, {
  header: 'div',
  selects: 'div',
  body: 'div',
  weekNumber: 'th'
}, {
  buttons: {
    previous: [UButton, stepDefaults('previous')],
    next: [UButton, stepDefaults('next')]
  },
  primitives: [calendar]
})

/**
 * The parts of Calendar with the classes of its theme, to arrange its DOM yourself.
 * `Calendar` is UI SDK's root and takes the variants (`color`, `variant`, `size`), `ui` and `class`.
 * Each part is UI SDK's, with the same props, slots and events. `CalendarPrevious` and `CalendarNext`
 * are a Button and take its props. With a `#render` slot they are bound to what you render.
 * `CalendarWeekdays` and `CalendarWeeks` render the `thead` and `tbody` of a grid with UI SDK's rows, which take no class: write the rows yourself, from the grid's state, to style them.
 * `CalendarHeader`, `CalendarSelects`, `CalendarBody` and `CalendarWeekNumber` are elements of ours
 * that hold the parts like `UCalendar` does.
 */
export const Calendar: Parts['root'] = parts.root
export const CalendarPrevious: Parts['previous'] = parts.previous
export const CalendarNext: Parts['next'] = parts.next
export const CalendarHeading: Parts['heading'] = parts.heading
export const CalendarMonthSelect: Parts['monthSelect'] = parts.monthSelect
export const CalendarYearSelect: Parts['yearSelect'] = parts.yearSelect
export const CalendarGrid: Parts['grid'] = parts.grid
export const CalendarWeekdays: Parts['weekdays'] = parts.weekdays
export const CalendarWeekday: Parts['weekday'] = parts.weekday
export const CalendarWeeks: Parts['weeks'] = parts.weeks
export const CalendarDay: Parts['day'] = parts.day
export const CalendarHeader: Parts['header'] = parts.header
export const CalendarSelects: Parts['selects'] = parts.selects
export const CalendarBody: Parts['body'] = parts.body
export const CalendarWeekNumber: Parts['weekNumber'] = parts.weekNumber

/** Gives the parts below the calling component the classes of the Calendar theme, for a component of your own around them. */
export const useCalendarParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Previous: typeof Previous
  Next: typeof Next
  Heading: typeof Heading
  MonthSelect: typeof MonthSelect
  YearSelect: typeof YearSelect
  Grid: typeof Grid
  Weekdays: typeof Weekdays
  Weekday: typeof Weekday
  Weeks: typeof Weeks
  Day: typeof Day
} = { Root, Previous, Next, Heading, MonthSelect, YearSelect, Grid, Weekdays, Weekday, Weeks, Day }

// UI SDK's date helpers, for the arithmetic and the formatting of the ISO dates a Calendar takes
export { addDays, addMonths, addYears, clampDate, daysBetween, daysInMonth, endOfMonth, endOfWeek, formatDate, formatDateRange, isISODate, isSameMonth, isoDate, parseDate, startOfMonth, startOfWeek, toISODate, todayDate, weekday } from '@ui-sdk/vue/date'
export type { ISODate } from '@ui-sdk/vue/date'
