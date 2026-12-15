---
description: Show a measurement within a known range, such as storage used or an account quota.
category: element
keywords:
  - meter
  - gauge
  - quota
  - storage
  - battery
links:
  - label: Meter
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/meter
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Meter.vue
navigation.badge: New
---

## Usage

Use the `value` prop to set the reading of the Meter, between `min` and `max`. It fills the track, and screen readers announce the same value through the `meter` role.

::component-code
---
props:
  value: 68
  label: 'Storage used'
  status: true
---
::

::note
Use the Meter for a value within a known range, like storage used, a battery level or an account quota. Use the [`Progress`](/docs/components/progress) component for a task working toward completion, like an upload, and the [`MeterGroup`](/docs/components/meter-group) component to split one track into several readings.
::

### Label

Use the `label` prop to name the meter. It shows above the track and screen readers announce it.

::component-code
---
props:
  value: 68
  label: 'Storage used'
---
::

::note
Without a visible label, name the meter with `aria-label`.
::

### Min / Max

Use the `min` and `max` props to set the range. They default to `0` and `100`. A value outside the range is clamped for the fill, the percentage and `aria-valuenow`.

::component-code
---
ignore:
  - format
props:
  value: 720
  min: 300
  max: 850
  label: 'Credit score'
  status: true
  format:
    style: 'decimal'
---
::

### Status

Use the `status` prop to display the formatted value next to the label. The value is already part of the meter's accessible description, so the visible value is hidden from screen readers.

::component-code
---
props:
  value: 40
  status: true
---
::

### Format

Use the `format` prop to change how the value reads, with `Intl.NumberFormat` options or a function of the value. A percent style, the default, shows where the value sits between `min` and `max`. Any other style shows the value itself.

::component-code
---
ignore:
  - format
props:
  value: 120
  max: 250
  label: 'Storage'
  status: true
  format:
    style: 'unit'
    unit: 'gigabyte'
---
::

::note
The value is formatted in the locale of your app, or in the one of the `locale` prop.
::

### Color

Use the `color` prop to change the color of the Meter.

::component-code
---
props:
  value: 68
  color: neutral
---
::

::tip
This prop also accepts any CSS color value for palettes outside the theme.
::

### Size

Use the `size` prop to change the size of the Meter.

::component-code
---
props:
  value: 68
  label: 'Storage used'
  status: true
  size: xl
---
::

## Examples

### With formats and locales

Each meter formats its own value as a unit, a currency, custom text or a localized percentage. Set `dir="rtl"` on the surrounding content to fill the track from the right.

::component-example
---
name: meter-format-example
---
::

### With a value label

Use the `get-value-label` prop when a screen reader needs more context than the visible number. It receives the value and details with the `formatted` value, its `percent`, `min` and `max`. Here the visible value stays compact while screen readers announce "750 of 1000 requests, 75%".

::component-example
---
name: meter-value-label-example
---
::

### Changing the value

The Meter follows its `value` prop and has no event: pass a new value when the reading changes. The indicator animates to it, unless the user prefers reduced motion.

## Parts

To arrange the DOM yourself, import the parts of the Meter from `@nuxt/ui/meter`. Each one comes with the classes of the Meter theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/meter) of the same name. Here the track sits above the label.

::component-example
---
name: meter-parts-example
---
::

| Part | Renders |
| ---- | ---- |
| `Meter`{lang="ts-type"} | A `div`, the meter. Takes the variants, `ui`, `class` and `as`. |
| `MeterLabel`{lang="ts-type"} | A `span` that names the meter. |
| `MeterValue`{lang="ts-type"} | A `span` with the formatted value. Content replaces it. |
| `MeterTrack`{lang="ts-type"} | A `div`, the rail. |
| `MeterIndicator`{lang="ts-type"} | A `div`, the filled part of the track, as wide as the value. |

::note
The root exposes the reading as `--meter-value`, like `40%`, to place other content alongside it. The parts have no state attributes. The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
