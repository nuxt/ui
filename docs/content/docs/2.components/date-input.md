---
title: DateInput
description: 'An input to type a date one part at a time, in the order of the locale.'
category: form
keywords:
  - date field
  - date picker
  - datepicker
  - calendar input
links:
  - label: DateInput
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/date-input
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/DateInput.vue
---

## Usage

Use the `v-model` directive to control the date. It is an ISO string like `'2022-02-03'`, and `null` until every part holds something, so you only see whole dates.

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

Each part is a small input. Type digits and it moves on to the next one, or press :kbd{value="ArrowUp"} and :kbd{value="ArrowDown"} to step it. A whole date can be pasted in any part.

### Locale

The order of the parts, their separators and the clock follow the locale set with [`provideLocale`](/docs/getting-started/integrations/i18n/nuxt#locale). Use the `locale` prop to show another one.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: '2022-02-06'
  locale: 'de-DE'
---
::

::note
Dates are always Gregorian, with the digits 0 to 9, so the value means the same date everywhere.
::

### Granularity

Use the `granularity` prop to add the time, down to the `hour`, the `minute` or the `second`. The value becomes a local date and time like `'2022-02-06T14:30'`. Use the `hour-cycle` prop to force a 12 or 24 hour clock.

::component-code
---
ignore:
  - defaultValue
items:
  granularity:
    - day
    - hour
    - minute
    - second
props:
  granularity: minute
  defaultValue: '2022-02-06T14:30'
---
::

::tip{to="/docs/components/time-input"}
Use the TimeInput component for a time alone.
::

### Color

Use the `color` prop to change the color of the DateInput.

::component-code
---
props:
  color: neutral
  highlight: true
---
::

### Variant

Use the `variant` prop to change the variant of the DateInput.

::component-code
---
props:
  variant: subtle
---
::

### Size

Use the `size` prop to change the size of the DateInput.

::component-code
---
props:
  size: xl
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the DateInput.

::component-code
---
props:
  icon: 'i-lucide-calendar'
---
::

::note
Use the `leading` and `trailing` props to set the icon position or the `leading-icon` and `trailing-icon` props to set a different icon for each position.
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the DateInput.

::component-code
---
prettier: true
ignore:
  - avatar.loading
props:
  avatar:
    src: 'https://github.com/vuejs.png'
    loading: lazy
  size: md
  variant: outline
---
::

### Disabled

Use the `disabled` prop to disable the DateInput.

::component-code
---
props:
  disabled: true
---
::

### Read-only

Use the `read-only` prop to let the date take focus and submit without being changed.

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

### Within a Field

You can use the DateInput within a [Field](/docs/components/field) component to display a label, help text or a required indicator. The Field labels and describes the group of segments.

::component-example
---
name: 'date-input-field-example'
---
::

### Within a form

Set `name` to submit the ISO date with a native form. With `required`, an empty or partial date blocks the submit. :kbd{value="enter"} in a segment submits the form, and a form reset restores the default value.

::component-example
---
name: 'date-input-form-example'
---
::

### With min/max dates

Use the `min` and `max` props to limit the dates. A date outside of them is invalid: the input sets `data-invalid` and its form won't submit.

::component-example
---
name: 'date-input-min-max-dates-example'
---
::

### With unavailable dates

Use the `unavailable` prop to mark dates that can't be chosen. It takes the same matchers as the [Calendar](/docs/components/calendar#with-unavailable-dates): ISO dates, `{ from, to }`, `{ weekday: [0, 6] }`, a function or a list of these.

::component-example
---
name: 'date-input-unavailable-dates-example'
---
::

### With a controller

Every DateInput has a controller, exposed through a template ref. `setValue()` sets the date, `clear()` empties every part and `focus()` focuses a part by its unit, like `'year'`.

::component-example
---
name: 'date-input-controller-example'
---
::

::tip
You can also pass your own `createDateInputController()` to the `controller` prop, to share it.
::

### As a date picker

Use the [DatePicker](/docs/components/date-picker) component to pick the date from a calendar too, or a range of dates.

## Parts

To arrange the DOM yourself, import the parts from `@nuxt/ui/date-input`. Each one comes with the classes of the DateInput theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/date-input) of the same name.

::component-example
---
name: 'date-input-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `DateInput`{lang="ts-type"} | The box, a `div` with the hidden input the value submits with. Takes the variants of the theme, `ui` and `class`. Its default slot gets the `state` and its `segments`. |
| `DateInputSegment`{lang="ts-type"} | A part of the date, from its `segment`: an `input` you type in, or a `span` for the text between them. |
| `DateInputLeading`{lang="ts-type"}, `DateInputTrailing`{lang="ts-type"} | A `span` at the start or the end of the box. |

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event runs before `update:modelValue`. It receives the new value and its `details`: the `reason`, like `input-change`, `step-key`, `paste`, `reset` or `imperative`, the DOM `event` and a `cancel()` function that keeps the date as it was.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `DateInputController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `clear()` and `focus(segment?)` |

## Theme

:component-theme

## Changelog

:component-changelog
