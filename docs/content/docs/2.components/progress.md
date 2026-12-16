---
description: An indicator showing the progress of a task.
category: element
keywords:
  - progress bar
  - loading bar
  - meter
links:
  - label: Progress
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/progress
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Progress.vue
---

## Usage

Use the `value` prop to set the value of the Progress, between `min` and `max`.

::component-code
---
external:
  - value
props:
  value: 50
---
::

::note
Name the bar with the [`label`](#label) prop, or with `aria-label` when it has no visible label.
::

::note
The Progress shows a task working toward completion. For a reading within a known range, like storage used, use the [`Meter`](/docs/components/meter) component. To split one track into several readings, use the [`MeterGroup`](/docs/components/meter-group) component.
::

### Label

Use the `label` prop to name the bar. It shows above the bar and screen readers announce it.

::component-code
---
external:
  - value
props:
  value: 50
  label: 'Uploading'
---
::

### Max

Use the `min` and `max` props to set the range of the Progress. They default to `0` and `100`.

::component-code
---
external:
  - value
props:
  value: 3
  max: 4
---
::

Use the `max` prop with an array of strings to display the active step under the bar. The value is then the index of the current step.

::component-code
---
prettier: true
ignore:
  - max
external:
  - value
props:
  value: 3
  max:
    - 'Waiting...'
    - 'Cloning...'
    - 'Migrating...'
    - 'Deploying...'
    - 'Done!'
---
::

### Status

Use the `status` prop to display the formatted value above the bar.

::component-code
---
external:
  - value
props:
  value: 50
  status: true
---
::

::tip
The value tracks the end of the bar, use `:ui="{ value: 'w-full' }"` to make it span the full width instead.
::

### Format

Use the `format` prop to change how the value reads, with `Intl.NumberFormat` options or a function of the value. A percent style, the default, shows where the value sits between `min` and `max`. Any other style shows the value itself.

::component-code
---
ignore:
  - format
external:
  - value
props:
  value: 12
  max: 64
  status: true
  format:
    style: 'unit'
    unit: 'gigabyte'
---
::

::note
The value is formatted in the locale of your app, or in the one of the `locale` prop. Use the `get-value-label` prop to give screen readers more context than the visible text, like "3 of 12 files".
::

### Indeterminate

When the value is `null` or not set, the Progress becomes _indeterminate_. The progress bar is animated as a `carousel`, but you can change it using the [`animation`](#animation) prop.

::component-code
---
external:
  - value
props:
  value: null
---
::

### Animation

Use the `animation` prop to change the animation of the Progress to an inverse carousel, a swinging bar or an elastic bar. Defaults to `carousel`.

::component-code
---
props:
  animation: swing
---
::

::tip
The animation is automatically disabled when the user prefers reduced motion, the indeterminate bar is displayed as a full width pulse instead.
::

### Orientation

Use the `orientation` prop to change the orientation of the Progress. Defaults to `horizontal`.

::component-code
---
ignore:
  - class
props:
  orientation: vertical
  class: 'h-48'
---
::

### Color

Use the `color` prop to change the color of the Progress.

::component-code
---
props:
  color: neutral
---
::

::tip
This prop also accepts any CSS color value for palettes outside the theme.
::

### Size

Use the `size` prop to change the size of the Progress.

::component-code
---
props:
  size: xl
---
::

### Inverted

Use the `inverted` prop to visually invert the Progress.

::component-code
---
props:
  inverted: true
  value: 25
---
::

## Examples

### With formats and locales

Each bar formats its own value as a unit, a currency, custom text or a localized percentage. Set `dir="rtl"` on the surrounding content to fill the track from the right.

::component-example
---
name: progress-format-example
---
::

### With a value label

Use the `get-value-label` prop when a screen reader needs more context than the visible number. It receives the value and details with the `formatted` value, its `percent`, `min` and `max`. Here the visible value stays compact while screen readers announce "3 of 12 files, 25%".

::component-example
---
name: progress-value-label-example
---
::

### Changing the value

Pass the latest `value` as the task goes on. The indicator animates to it, unless the user prefers reduced motion, and the bar gets `data-complete` once the value reaches `max`.

::component-example
---
collapse: true
name: progress-changing-value-example
---
::

## Parts

To arrange the DOM yourself, import the parts of the Progress from `@nuxt/ui/progress`. Each one comes with the classes of the Progress theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/progress) of the same name.

::component-example
---
name: progress-parts-example
---
::

| Part | Renders |
| ---- | ---- |
| `Progress`{lang="ts-type"} | A `div`, the progressbar. Takes the variants, `ui`, `class` and `as`. |
| `ProgressLabel`{lang="ts-type"} | A `span` that names the bar. |
| `ProgressValue`{lang="ts-type"} | A `span` with the formatted value. |
| `ProgressTrack`{lang="ts-type"} | A `div`, the rail. |
| `ProgressIndicator`{lang="ts-type"} | A `div`, the filled part of the track. |
| `ProgressSteps`{lang="ts-type"}, `ProgressStep`{lang="ts-type"} | A `div`, the list of steps and one step. A step takes its `step` variant. |

::note
The root exposes the value as `--progress-value`, like `40%`, unset while indeterminate. Every part gets `data-indeterminate` while the value is unknown, since the indicator has no width then, `data-progressing` while it's below `max` and `data-complete` once it reaches it. The module also exports `unstyled`, the same parts without a class.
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
