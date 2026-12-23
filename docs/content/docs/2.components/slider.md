---
description: An input to select a numeric value within a range.
category: form
keywords:
  - range slider
links:
  - label: Slider
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/slider
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Slider.vue
---

## Usage

Use the `v-model` directive to control the value of the Slider.

::component-code
---
external:
  - modelValue
props:
  modelValue: 50
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: 50
---
::

::tip
Use `aria-label` or `aria-labelledby` to name a single thumb Slider. They go to the thumb, a native range input. Within a [Field](/docs/components/field), its label names the thumb.

The thumbs of a multiple thumbs Slider are named by their position so they can be told apart, `Minimum` / `Maximum` for two thumbs and `Value n of m` for three or more. An `aria-label` names the Slider as a whole through the `group` role of the root.
::

### Min / Max

Use the `min` and `max` props to set the minimum and maximum values of the Slider. Defaults to `0` and `100`.

::component-code
---
ignore:
  - defaultValue
props:
  min: 0
  max: 50
  defaultValue: 50
---
::

### Step

Use the `step` prop to set the increment value of the Slider. Defaults to `1`.

::component-code
---
ignore:
  - defaultValue
props:
  step: 10
  defaultValue: 50
---
::

Use the `large-step` prop to set the increment of Page Up, Page Down and Shift with an arrow key. Defaults to ten steps.

::component-code
---
ignore:
  - defaultValue
props:
  largeStep: 25
  defaultValue: 50
---
::

### Multiple

Use the `v-model` directive or the `default-value` prop with an array of values to create a range Slider.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: [25, 75]
---
::

Use the `min-steps-between-thumbs` prop to limit the minimum distance between the thumbs.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: [25, 50, 75]
  minStepsBetweenThumbs: 10
---
::

### Thumb Alignment

Use the `thumb-alignment` prop to change where a thumb sits on its value. Defaults to `center`, which centers the thumb on its value, so half of it hangs past the track at the ends. With `edge`, the thumb stays inside the track.

::component-code
---
ignore:
  - defaultValue
props:
  thumbAlignment: edge
  defaultValue: 0
---
::

### Format

Use the `format` prop to set what screen readers announce for each thumb, with the options of [`Intl.NumberFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options) or a function of the value. The value stays a plain number.

::component-code
---
ignore:
  - defaultValue
  - format
props:
  defaultValue: 0.6
  max: 1
  step: 0.01
  format:
    style: 'percent'
---
::

::note
The value is formatted in the locale set with [`provideLocale`](/docs/getting-started/integrations/i18n/nuxt#locale). Use the `locale` prop to format it in another one.
::

### Orientation

Use the `orientation` prop to change the orientation of the Slider. Defaults to `horizontal`.

::component-code
---
ignore:
  - defaultValue
  - class
props:
  orientation: vertical
  defaultValue: 50
  class: 'h-48'
---
::

### Color

Use the `color` prop to change the color of the Slider.

::component-code
---
ignore:
  - defaultValue
props:
  color: neutral
  defaultValue: 50
---
::

### Size

Use the `size` prop to change the size of the Slider.

::component-code
---
ignore:
  - defaultValue
props:
  size: xl
  defaultValue: 50
---
::

### Disabled

Use the `disabled` prop to disable the Slider.

::component-code
---
ignore:
  - defaultValue
props:
  disabled: true
  defaultValue: 50
---
::

### Read-only

Use the `read-only` prop to show the value without letting it change. The thumbs stay focusable and the value is still submitted with a form.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: 50
---
::

## Examples

### Within a Field

You can use the Slider within a [Field](/docs/components/field) component to display a label, help text or a required indicator.

::component-example
---
name: 'slider-field-example'
---
::

### With the value on the thumb

Use the `#thumb` slot to render something inside each thumb. It gets the state of the thumb, `{ index, thumbValue, percent, dragging, disabled, readOnly, required, orientation }`, here to show the value above the thumb.

::component-example
---
name: 'slider-thumb-slot-example'
---
::

### Control the value

Use the `v-model` directive or the `model-value` prop to control the value. The `value-change` event receives the new value and its `details`, with the `reason` of the change and the `thumb` that moved. Call `details.cancel()` to keep the current value. The `value-commit` event runs once the interaction ends, to save the value.

:component-example{name="slider-value-change-example"}

### In a form

Use the `name` prop to submit the value with a form: the number, or a range as `200/800`. A form reset restores the default value.

:component-example{name="slider-form-example"}

### With a controller

Every Slider has a controller, exposed through a template ref, to change or focus it from other controls. `setValue()` sets the value, clamped and snapped to the step, `getValue()` reads it and `focus()` focuses a thumb.

::component-example
---
collapse: true
name: 'slider-controller-example'
---
::

::tip
You can also pass your own `createSliderController()` to the `controller` prop, to share it.
::

## Parts

The Slider renders a track and one thumb per value. To arrange the DOM yourself, for example to show the formatted value next to a label, import its parts from `@nuxt/ui/slider`. Each one comes with the classes of the Slider theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/slider) of the same name.

::component-example
---
collapse: true
name: 'slider-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Slider`{lang="ts-type"} | A `div` with the `group` role. Takes the variants of the theme, `ui` and `class`. |
| `SliderControl`{lang="ts-type"} | The area that takes the presses, around the track. |
| `SliderTrack`{lang="ts-type"} | The track, which holds the indicator and the thumbs. |
| `SliderIndicator`{lang="ts-type"} | The filled part of the track. |
| `SliderThumb`{lang="ts-type"} | A thumb, around a native range input. Give each one its `index`, and in a range its own `aria-label`. |
| `SliderValue`{lang="ts-type"} | An `output` with the formatted value, a range joined with an en dash, in muted text. |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` and `value-commit` events receive the value and its `details`: the `reason`, the DOM `event`, the `thumb` that moved and, on `value-change`, a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `track-press`{lang="ts-type"} | A press on the track moved the nearest thumb there. |
| `drag`{lang="ts-type"} | A thumb was dragged. |
| `step-key`{lang="ts-type"} | An arrow key, Page Up, Page Down, Home or End. |
| `accessibility-adjust`{lang="ts-type"} | A screen reader's adjust gesture. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the value, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `SliderController`{lang="ts-type"}, with `getValue()`, `setValue(value)` and `focus(thumb?)` |

## Theme

:component-theme

## Changelog

:component-changelog
