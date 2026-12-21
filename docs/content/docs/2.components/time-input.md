---
title: TimeInput
description: 'An input to type a time one part at a time, on the clock of the locale.'
category: form
keywords:
  - time picker
  - time field
  - clock
  - hour
links:
  - label: TimeInput
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/time-input
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/TimeInput.vue
---

## Usage

Use the `v-model` directive to control the time. It is a string like `'14:30'`, and `null` until every part holds something.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: '12:30'
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: '09:45'
---
::

Each part is a small input. Type digits and it moves on to the next one, press :kbd{value="ArrowUp"} and :kbd{value="ArrowDown"} to step it, or type an A or a P to switch between AM and PM.

### Locale

The clock and the separators follow the locale set with [`provideLocale`](/docs/getting-started/integrations/i18n/nuxt#locale). Use the `locale` prop to show another one.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: '16:30'
  locale: 'de-DE'
---
::

### Hour Cycle

Use the `hour-cycle` prop to force a `12` or a `24` hour clock. Defaults to the clock of the locale.

::component-code
---
ignore:
  - defaultValue
props:
  hourCycle: 24
  defaultValue: '16:30'
---
::

### Granularity

Use the `granularity` prop to show the time down to the `hour`, the `minute` or the `second`. Defaults to `minute`. With `second`, the value is like `'14:30:15'`.

::component-code
---
ignore:
  - defaultValue
items:
  granularity:
    - hour
    - minute
    - second
props:
  granularity: second
  defaultValue: '16:30:15'
---
::

### Color

Use the `color` prop to change the color of the TimeInput.

::component-code
---
props:
  color: neutral
  highlight: true
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Variant

Use the `variant` prop to change the variant of the TimeInput.

::component-code
---
props:
  variant: subtle
---
::

### Size

Use the `size` prop to change the size of the TimeInput.

::component-code
---
props:
  size: xl
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the TimeInput.

::component-code
---
props:
  icon: 'i-lucide-clock'
---
::

::note
Use the `leading` and `trailing` props to set the icon position or the `leading-icon` and `trailing-icon` props to set a different icon for each position.
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the TimeInput.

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

Use the `disabled` prop to disable the TimeInput.

::component-code
---
props:
  disabled: true
---
::

### Read-only

Use the `read-only` prop to let the time take focus and submit without being changed.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: '09:45'
---
::

## Examples

### Within a Field

You can use the TimeInput within a [Field](/docs/components/field) component to display a label, help text or a required indicator.

::component-example
---
name: 'time-input-field-example'
---
::

### With min/max times

Use the `min` and `max` props to limit the time, like `min="09:00"` and `max="17:30"`. A time outside of them is invalid: the input sets `data-invalid` and its form won't submit.

### With a controller

Every TimeInput has a controller, exposed through a template ref, with `getValue()`, `setValue(value)`, `clear()` and `focus(segment?)`. You can also pass your own `createTimeInputController()` to the `controller` prop.

## Parts

To arrange the DOM yourself, import `TimeInput`, `TimeInputSegment`, `TimeInputLeading` and `TimeInputTrailing` from `@nuxt/ui/time-input`. They work like the [parts of the DateInput](/docs/components/date-input#parts), with the classes of the TimeInput theme.

::component-example
---
name: 'time-input-parts-example'
---
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event runs before `update:modelValue`. It receives the new value and its `details`: the `reason`, like `input-change`, `step-key`, `paste`, `reset` or `imperative`, the DOM `event` and a `cancel()` function that keeps the time as it was.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `TimeInputController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `clear()` and `focus(segment?)` |

## Theme

:component-theme

## Changelog

:component-changelog
