---
title: ColorPicker
description: A component to select a color.
category: form
keywords:
  - colour picker
  - swatch
  - hex
  - oklch
links:
  - label: ColorPicker
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/color-picker
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/ColorPicker.vue
---

## Usage

Use the `v-model` directive to control the value of the ColorPicker. The value is a CSS color string.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: '#00c16a'
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state. Without it, the ColorPicker starts at black.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: '#00bcd4'
---
::

::tip
Drag the thumbs, or focus them and use the arrow keys. The area is one slider for two channels, and screen readers hear both. Use `aria-label` to name the ColorPicker, or put it in a [Field](#within-a-field).
::

### Format

Use the `format` prop to set how the value is written: `hex`, or a CSS color space like `srgb`, `hsl`, `hwb`, `lab`, `lch`, `oklab`, `oklch` or `display-p3`. Defaults to `hex` in the `hsv` space, and to the space itself in the others.

::component-code
---
ignore:
  - modelValue
  - format
external:
  - modelValue
props:
  format: hsl
  modelValue: 'hsl(153 100% 37.8%)'
---
::

### Space

Use the `space` prop to set the space the area and the slider edit in: `hsv` has hue, saturation and brightness, `hsl` hue, saturation and lightness, `srgb` red, green and blue, and `oklch` lightness, chroma and hue. Defaults to `hsv`. In `hsv` and `hsl`, the hue slider shows every hue at full saturation. In `oklch`, it shows them at the current lightness and chroma. The thumbs of the area and the sliders are named and read in the language of the [locale](/docs/getting-started/integrations/i18n/nuxt), like `Saturation and brightness` and `Saturation 50%, Brightness 30%`.

::component-code
---
ignore:
  - defaultValue
props:
  space: oklch
  defaultValue: 'oklch(0.62 0.19 259)'
---
::

::note
Colors stay inside sRGB. Use the `gamut` prop with `p3` for wide-gamut screens, or `false` to allow any color. While a drag goes past the edge, the value is already the closest color inside it.
::

### Alpha

Use the `alpha` prop to show a slider for the alpha channel next to the hue slider.

::component-code
---
ignore:
  - defaultValue
props:
  alpha: true
  defaultValue: '#00c16a80'
---
::

### Size

Use the `size` prop to set the size of the ColorPicker.

::component-code
---
props:
  size: xl
---
::

### Disabled

Use the `disabled` prop to disable the ColorPicker.

::component-code
---
props:
  disabled: true
---
::

### Read-only

Use the `read-only` prop to keep the thumbs focusable and the value submitted, while drags and keys leave the color alone.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: '#0ea5e9'
---
::

## Examples

### As a color chooser

Use a [Button](/docs/components/button) and a [Popover](/docs/components/popover) component to create a color chooser.

::component-example
---
name: 'color-picker-chooser-example'
---
::

### Within a Field

You can use the ColorPicker within a [Field](/docs/components/field) component, whose label names it.

::component-example
---
name: 'color-picker-field-example'
---
::

### Control the value

Use the `v-model` directive or the `model-value` prop to control the value. The `value-change` event runs on every step of a drag, with the `details` of the change: its `reason` and the `color` the parts hold. Call `details.cancel()` to keep the current value. The `value-commit` event runs once the drag or the key press ends, to save the color.

:component-example{name="color-picker-value-commit-example"}

### In a form

Use the `name` prop to submit the value with a form. A form reset restores the default value.

:component-example{name="color-picker-form-example"}

### With a controller

Every ColorPicker has a controller, exposed through a template ref, to change or focus it from other controls. `setValue()` sets the color, `getValue()` reads it and `focus()` focuses the area.

::component-example
---
collapse: true
name: 'color-picker-controller-example'
---
::

::tip
You can also pass your own `createColorPickerController()` to the `controller` prop, to share it.
::

## Parts

The ColorPicker renders an area and a hue slider. To arrange the DOM yourself, for example to add an eye dropper, an alpha slider, a format select, a text input that reads any CSS color and presets, import its parts from `@nuxt/ui/color-picker`. Each one comes with the classes of the ColorPicker theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/color-picker) of the same name. The parts name their thumbs and read their values in English: pass `aria-label` and `aria-valuetext` to a thumb to say them in another language.

It also exports UI SDK's color helpers: `parseColor` reads any CSS color and `formatColor` writes one in a `ColorFormat`, like `hex` or `oklch`. Use them to switch the format of the value. `convertColor`, `toGamut`, `mixColor` and `contrastRatio` convert, mix and compare colors.

::component-example
---
collapse: true
name: 'color-picker-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `ColorPicker`{lang="ts-type"} | A `div` with the `group` role, and the hidden input a form submits. Takes the variant `size`, `ui` and `class`. |
| `ColorPickerArea`{lang="ts-type"} | The area for two channels, `x` and `y`. |
| `ColorPickerAreaCanvas`{lang="ts-type"} | A `canvas` that paints the area, for the `srgb` and `oklch` spaces. |
| `ColorPickerAreaThumb`{lang="ts-type"} | The thumb of the area, a slider for both channels. |
| `ColorPickerSlider`{lang="ts-type"} | A slider for one `channel`, like `hue` or `alpha`. Takes an `orientation`. |
| `ColorPickerSliderThumb`{lang="ts-type"} | The thumb of a slider. |
| `ColorPickerSwatch`{lang="ts-type"} | The color, named for screen readers. |
| `ColorPickerSwatches`{lang="ts-type"}, `ColorPickerSwatchItem`{lang="ts-type"} | A list of preset colors, one tab stop. |
| `ColorPickerInput`{lang="ts-type"} | A text `input` that reads any CSS color, styled as an outline field of the picker's size. |
| `ColorPickerChannelInput`{lang="ts-type"} | A number `input` for one `channel`, styled like `ColorPickerInput` at a fixed width. |
| `ColorPickerEyeDropper`{lang="ts-type"} | A [Button](/docs/components/button) that picks a color from the screen, where the browser can. A neutral outline Button of the picker's size, it takes the props of a Button, like `icon`. |

::note
The module also exports `unstyled`, the same parts without a class.
::

The parts can edit other channels than the ColorPicker does. Set `x` and `y` on `ColorPickerArea`, or `channel` and `orientation` on `ColorPickerSlider`, like a hue and lightness area next to a vertical saturation slider. Each part gets its `state` in its default slot: a slider thumb has its `channelValue`, a preset whether it's `selected`, and every part the `color`.

::component-example
---
collapse: true
name: 'color-picker-channels-example'
---
::

## API

### Props

:component-props

### Emits

:component-emits

The `value-change` and `value-commit` events receive the value and its `details`: the `reason`, the DOM `event`, the `color` and, on `value-change`, a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `track-press`{lang="ts-type"} | A press on the area or a slider moved its thumb there. |
| `drag`{lang="ts-type"} | A thumb was dragged. |
| `step-key`{lang="ts-type"} | An arrow key, Page Up, Page Down, Home or End. |
| `input-commit`{lang="ts-type"} | A color typed in an input was committed. |
| `item-press`{lang="ts-type"} | A preset was picked. |
| `eye-dropper-pick`{lang="ts-type"} | The eyedropper picked a color. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the value, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `ColorPickerController`{lang="ts-type"}, with `getValue()`, `setValue(value)` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
