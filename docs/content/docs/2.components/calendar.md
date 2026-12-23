---
description: A calendar component for selecting single dates, multiple dates or date ranges.
category: element
keywords:
  - date picker
  - datepicker
  - schedule
links:
  - label: Calendar
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/calendar
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Calendar.vue
---

## Usage

Use the `v-model` directive to control the selected date. Dates are ISO strings like `'2022-02-03'`, with no time or time zone, and `null` when nothing is selected.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: '2022-02-03'
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: '2022-02-06'
---
::

### Locale

Month names, weekday headers and the label of each day follow the locale set with [`provideLocale`](/docs/getting-started/integrations/i18n/nuxt#locale), and so does the first day of the week. Use the `locale` prop to show another one and the `week-starts-on` prop to start the week on another day, `0` for Sunday.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: '2022-02-06'
  locale: 'de-DE'
  weekStartsOn: 1
---
::

::note
Dates are always Gregorian.
::

### Mode

Use the `mode` prop to change what the calendar selects. Defaults to `single`. In `single` mode, set `deselectable` to let a second press on the selected date clear it.

With `multiple`, the value is a sorted list of dates and each press toggles one.

::component-code
---
prettier: true
ignore:
  - mode
  - modelValue
external:
  - modelValue
props:
  mode: multiple
  modelValue: ['2022-02-04', '2022-02-06', '2022-02-08']
---
::

With `range`, a first press picks the start and a second one the end. The value is `[start, end]` once both are picked.

::component-code
---
prettier: true
ignore:
  - mode
  - modelValue
external:
  - modelValue
props:
  mode: range
  modelValue: ['2022-02-03', '2022-02-20']
---
::

::tip
Use the `min-days` and `max-days` props to limit the length of a range, counting both ends.
::

### Month

Use the `default-month` prop or the `v-model:month` directive to control the first month shown, like `'2022-06'`. It defaults to the month of the selected date, else today's.

::component-code
---
ignore:
  - month
external:
  - month
model:
  - month
props:
  month: '2022-06'
---
::

### Months

Use the `months` prop to show several months side by side. Previous and Next turn one month, set the `page-by` prop to `page` to turn all of them.

::component-code
---
props:
  months: 2
  pageBy: page
---
::

### Month Controls

Use the `month-controls` prop to show the month controls. Defaults to `true`.

::component-code
---
props:
  monthControls: false
---
::

Use the `prev-month` and `next-month` props to override the month buttons. Their icons, `prev-month-icon` and `next-month-icon` like `prev-year-icon` and `next-year-icon`, flip in right-to-left text.

::component-code
---
prettier: true
ignore:
  - prevMonth.color
  - prevMonth.variant
  - nextMonth.color
  - nextMonth.variant
props:
  prevMonth:
    color: primary
    variant: soft
  nextMonth:
    color: primary
    variant: soft
---
::

### Year Controls

Use the `year-controls` prop to show the year controls. Defaults to `true`. They stop at the months of `min` and `max`.

::component-code
---
props:
  yearControls: false
---
::

Use the `prev-year` and `next-year` props to override the year buttons.

::component-code
---
prettier: true
ignore:
  - prevYear.color
  - prevYear.variant
  - nextYear.color
  - nextYear.variant
props:
  prevYear:
    color: primary
    variant: soft
  nextYear:
    color: primary
    variant: soft
---
::

### Month and Year Selects

Use the `month-select` and `year-select` props to replace the heading with a select of the months and of the years, to jump to a date far away like a birthday. The years run from `min` to `max`, or ten years either side of the year shown.

::component-code
---
ignore:
  - defaultMonth
  - min
  - max
props:
  monthSelect: true
  yearSelect: true
  defaultMonth: '1990-06'
  min: '1920-01-01'
  max: '2026-12-31'
---
::

### Fixed Weeks

Use the `fixed-weeks` prop to show six weeks in every month, so the calendar keeps its height.

::component-code
---
props:
  fixedWeeks: true
---
::

### Outside Days

Use the `show-outside-days` prop to show the days of the months before and after at the edges. Defaults to `true`.

::component-code
---
props:
  showOutsideDays: false
---
::

### Week Numbers

Use the `week-numbers` prop to show the ISO week number at the start of each week.

::component-code
---
props:
  weekNumbers: true
  fixedWeeks: true
---
::

### Weekday Format

Use the `weekday-format` prop to change how the weekday headers are written: `narrow`, `short`, `long` or `two-letter`. Defaults to `short`. The `month-format` prop does the same for the month names, with `narrow`, `short` or `long`.

::component-code
---
items:
  weekdayFormat:
    - narrow
    - short
    - two-letter
props:
  weekdayFormat: two-letter
---
::

### Color

Use the `color` prop to change the color of the calendar.

::component-code
---
hide:
  - mode
  - defaultValue
props:
  color: neutral
  mode: range
  defaultValue: ['2022-02-03', '2022-02-20']
---
::

### Variant

Use the `variant` prop to change the variant of the calendar.

::component-code
---
hide:
  - mode
  - defaultValue
props:
  variant: subtle
  mode: range
  defaultValue: ['2022-02-03', '2022-02-20']
---
::

### Size

Use the `size` prop to change the size of the calendar.

::component-code
---
props:
  size: xl
---
::

### Disabled

Use the `disabled` prop to disable the calendar.

::component-code
---
props:
  disabled: true
---
::

### Read-only

Use the `read-only` prop to let dates take focus without being picked.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: '2022-02-06'
---
::

## Examples

### With chip events

Use the `#day` slot and the [Chip](/docs/components/chip) component to add events to specific days.

::component-example
---
name: 'calendar-events-example'
---
::

### With unavailable dates

Use the `unavailable` prop to mark dates that can't be picked, like booked days. It takes ISO dates, `{ from, to }`, `{ weekday: [0, 6] }` for weekends, `{ before }`, `{ after }`, a function of the ISO date, or a list of these. Unavailable dates stay focusable, so keyboard users hear them, and a range can't hold one unless the `allow-unavailable` prop is set.

::component-example
---
name: 'calendar-unavailable-dates-example'
---
::

### With min/max dates

Use the `min` and `max` props to limit the dates. Dates outside of them can't take focus, and Previous and Next stop at their months.

::component-example
---
name: 'calendar-min-max-dates-example'
---
::

### With external controls

Use the `v-model:month` directive to turn the months from other controls. `@nuxt/ui/calendar` exports date helpers like `addMonths` for the arithmetic.

::component-example
---
name: 'calendar-external-controls-example'
---
::

### With today's date

Use the `todayDate` helper from `@nuxt/ui/calendar` to get today's ISO date in the browser's time zone, or in the one you pass it.

::component-example
---
name: 'calendar-today-example'
---
::

::note
The calendar reads today on the client. Use the `today` prop to pin it, and the `time-zone` prop to say which day today is. Neither changes the selected value.
::

### With a controller

Every Calendar has a controller, exposed through a template ref, to drive it from other controls. `setValue()` selects a value, `setMonth()`, `previous()` and `next()` turn the months, and `focus()` moves focus to a date, turning to its month.

::component-example
---
collapse: true
name: 'calendar-controller-example'
---
::

::tip
You can also pass your own `createCalendarController()` to the `controller` prop, to share it.
::

### As a date picker

Use the [DatePicker](/docs/components/date-picker) component to pick a date from a field that opens a calendar, with presets and a clear button.

## Parts

The Calendar renders its header, its controls and a grid for each month from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/calendar`. Each one comes with the classes of the Calendar theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/calendar) of the same name.

::component-example
---
collapse: true
name: 'calendar-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Calendar`{lang="ts-type"} | A `div`. Takes the variants of the theme, `ui` and `class`. |
| `CalendarPrevious`{lang="ts-type"}, `CalendarNext`{lang="ts-type"} | A [Button](/docs/components/button), with a chevron, that turns the months. |
| `CalendarHeading`{lang="ts-type"} | An `h2` that names the months shown. Keep it, visually hidden if you like, so a change of month is announced. |
| `CalendarMonthSelect`{lang="ts-type"}, `CalendarYearSelect`{lang="ts-type"} | A native `select` of the months or of the years. |
| `CalendarGrid`{lang="ts-type"} | The `table` of a month, from its `offset`. Its slot receives the `weekdays` and `weeks` to write the rows yourself. |
| `CalendarWeekdays`{lang="ts-type"}, `CalendarWeeks`{lang="ts-type"} | The `thead` and `tbody` of a grid, with their rows. |
| `CalendarWeekday`{lang="ts-type"} | A `th` with the name of a weekday, from its `index`. |
| `CalendarDay`{lang="ts-type"} | The `td` of a date, from its `value`. |
| `CalendarHeader`{lang="ts-type"}, `CalendarSelects`{lang="ts-type"}, `CalendarBody`{lang="ts-type"}, `CalendarWeekNumber`{lang="ts-type"} | The `div` and `th` elements the Calendar lays its parts in. |

::note
The module also exports `unstyled`, the same parts without a class, and the date helpers of UI SDK, like `addDays`, `addMonths`, `formatDate` and `todayDate`.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` and `month-change` events run before `update:modelValue` and `update:month`. They receive the new value and its `details`: the `reason`, the DOM `event` and a `cancel()` function that keeps things as they were.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | A day was pressed, or picked with Enter or Space. |
| `previous-press`{lang="ts-type"}, `next-press`{lang="ts-type"} | A month or a year button was pressed. |
| `list-navigation`{lang="ts-type"} | A key moved focus to another month. |
| `select-change`{lang="ts-type"} | The month or the year select changed. |
| `imperative`{lang="ts-type"} | The controller. |

In `range` mode, `anchor-change` reports the start while the end is being picked, and `null` once the range is done or :kbd{value="escape"} drops it. `focused-change` reports the date that takes the Tab stop. Use them to show the range being picked outside the Calendar. Both run before the change and can be canceled.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `CalendarController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `getMonth()`, `setMonth(month)`, `previous()`, `next()` and `focus(date?)` |

## Theme

:component-theme

## Changelog

:component-changelog
