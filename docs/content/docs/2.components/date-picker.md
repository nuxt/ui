---
title: DatePicker
description: 'A field to type a date or pick it from a calendar, or a range of dates.'
category: form
keywords:
  - datepicker
  - date range picker
  - calendar
  - popover
links:
  - label: DatePicker
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/date-picker
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/DatePicker.vue
---

## Usage

Use the `v-model` directive to control the date. It is an ISO string like `'2022-02-03'`, and `null` when nothing is picked.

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

The date can be typed in the order of the locale, like `02/06/2022` in American English, and the input reads it on :kbd{value="Enter"} or when it loses focus. It also reads ISO dates, digits without separators and month names. Text that isn't a date marks the input invalid and leaves the value as it was. The trigger opens a [Calendar](/docs/components/calendar) on the month of the value.

### Mode

Use the `mode` prop with `range` to pick a range of dates. The value is `[start, end]` once both ends are picked, with an input for each end. The calendar stays open after the start and closes on the end.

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

### Months

Use the `months` prop to show several months side by side in the calendar, and the `page-by` prop with `page` to turn them all at once.

::component-code
---
ignore:
  - mode
  - defaultOpen
props:
  mode: range
  months: 2
  pageBy: page
---
::

### Locale

The format of the inputs, their placeholder and the calendar follow the locale set with [`provideLocale`](/docs/getting-started/integrations/i18n/nuxt#locale). Use the `locale` prop to show another one. The calendar props `week-starts-on`, `weekday-format`, `fixed-weeks` and `show-outside-days` work here too.

::component-code
---
ignore:
  - defaultValue
props:
  locale: 'de-DE'
  defaultValue: '2022-02-06'
---
::

### Placeholder

Use the `placeholder` prop to set the text of the empty inputs. Defaults to the format of the locale, like `MM/DD/YYYY`.

::component-code
---
props:
  placeholder: 'Pick a date'
---
::

### Calendar

Use the `calendar` prop to pass props to the [Calendar](/docs/components/calendar) in the content, like `month-select` and `year-select` to jump to a date far away, `week-numbers` or `ui`.

::component-code
---
prettier: true
ignore:
  - defaultMonth
  - min
  - max
props:
  calendar:
    monthSelect: true
    yearSelect: true
  defaultMonth: '1990-06'
  min: '1920-01-01'
  max: '2026-12-31'
---
::

::note
The `day`, `weekday` and `heading` slots reach the Calendar too.
::

### Trigger

Use the `trigger` prop to customize or hide the button that opens the calendar. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - trigger.color
  - trigger.variant
props:
  trigger:
    color: primary
    variant: soft
---
::

Use the `trigger-icon` prop to customize its [Icon](/docs/components/icon). Defaults to `i-lucide-calendar`.

::component-code
---
props:
  triggerIcon: 'i-lucide-calendar-days'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.calendar` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.calendar` key.
:::
::

### Clear

Use the `clear` prop to show a button that clears the value, while there is one.

::component-code
---
ignore:
  - defaultValue
props:
  clear: true
  defaultValue: '2022-02-06'
---
::

Use the `clear-icon` prop to customize its [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

### Separator Icon

Use the `separator-icon` prop to change the [Icon](/docs/components/icon) between the two inputs of a range. Defaults to `i-lucide-minus`.

::component-code
---
ignore:
  - mode
props:
  mode: range
  separatorIcon: 'i-lucide-arrow-right'
---
::

### Content

Use the `content` prop to control how the calendar is rendered, like its `side` and `align`. Use the `presentation` prop with `auto` to show it as a sheet on small touch screens.

::component-code
---
prettier: true
ignore:
  - content.sideOffset
props:
  content:
    side: right
    align: start
    sideOffset: 8
---
::

### Color

Use the `color` prop to change the color of the DatePicker.

::component-code
---
props:
  color: neutral
  highlight: true
---
::

### Variant

Use the `variant` prop to change the variant of the DatePicker.

::component-code
---
props:
  variant: subtle
---
::

### Size

Use the `size` prop to change the size of the DatePicker and of its calendar.

::component-code
---
props:
  size: xl
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) at the start of the DatePicker, or the `avatar` prop to show an [Avatar](/docs/components/avatar).

::component-code
---
props:
  icon: 'i-lucide-plane'
---
::

### Disabled

Use the `disabled` prop to disable the DatePicker.

::component-code
---
props:
  disabled: true
---
::

### Read-only

Use the `read-only` prop to let people open the calendar and see its dates without changing the value.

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

### With presets

Use the `presets` prop to pick a value in one press beside the calendar, like the last 7 days. Each preset has a fixed `label` and `value`, and is pressed while its value is the one selected. The date helpers of `@nuxt/ui/calendar` do the arithmetic.

::component-example
---
name: 'date-picker-presets-example'
---
::

### With unavailable dates

Use the `min`, `max` and `unavailable` props to limit the dates. They apply to typing, to the calendar, to the presets and to the controller: a typed date outside of them is invalid, and a preset that holds one is disabled.

::component-example
---
name: 'date-picker-unavailable-dates-example'
---
::

### With a controller

Every DatePicker has a controller, exposed through a template ref. `setValue()` and `clear()` change the value, `setMonth()` the month shown, and `open()`, `close()` and `toggle()` the calendar.

::component-example
---
name: 'date-picker-controller-example'
---
::

::tip
You can also pass your own `createDatePickerController()` to the `controller` prop, to share it.
::

### Control dismissal

Set the `dismissible` prop to `false` to stop the :kbd{value="Escape"} key, an outside press and focus leaving from closing the calendar, like while a range has no end yet. The `dismiss-attempt` event runs for each refused dismissal with its `reason`. Set the `close-on-select` prop to `false` to keep the calendar open after a pick.

::component-example
---
name: 'date-picker-dismiss-example'
---
::

### Within a Form

Use the DatePicker in a [Field](/docs/components/field) to give it a label, a description and the error of its form. The `name` prop submits the ISO date, and `start-name` and `end-name` the ends of a range. The `required` prop and text that isn't a date both block the submit.

::component-example
---
name: 'date-picker-form-example'
---
::

## Parts

To arrange the DOM yourself, import the parts from `@nuxt/ui/date-picker`. Each one comes with the classes of the DatePicker theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/date-picker) of the same name. In the content, the parts of `@nuxt/ui/calendar` read the picker's calendar and take the classes of the Calendar theme, at the picker's size and color.

::component-example
---
collapse: true
name: 'date-picker-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `DatePicker`{lang="ts-type"} | The box, a `div` with the hidden inputs the value submits with. Takes the variants of the theme, `ui` and `class`. |
| `DatePickerInput`{lang="ts-type"} | A text `input`, for the start of a range with `end`. |
| `DatePickerTrigger`{lang="ts-type"}, `DatePickerClear`{lang="ts-type"} | A [Button](/docs/components/button) that opens the calendar, or clears the value. |
| `DatePickerContent`{lang="ts-type"} | The popup, a `div` with the `dialog` role. Renders a calendar when empty. |
| `DatePickerPreset`{lang="ts-type"} | A [Button](/docs/components/button) that picks its `value`. |
| `DatePickerHint`{lang="ts-type"} | A `span` with the format of the locale, which describes the input, in muted text inside the box. |
| `DatePickerLeading`{lang="ts-type"}, `DatePickerTrailing`{lang="ts-type"}, `DatePickerPresets`{lang="ts-type"} | The `span` elements at the start and the end of the box, and the `div` of the presets. |

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change`, `month-change` and `open-change` events run before their `update:` event. They receive the new value and its `details`: the `reason`, like `item-press`, `input-commit`, `preset-press`, `clear-press` or `trigger-press`, the DOM `event` and a `cancel()` function that keeps things as they were.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| undefined>`{lang="ts-type"} |
| `controller`{lang="ts-type"} | `DatePickerController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `clear()`, `getMonth()`, `setMonth(month)`, `open()`, `close()`, `toggle()` and `focus(date?)` |

## Theme

:component-theme

## Changelog

:component-changelog
