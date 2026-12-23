---
title: NumberInput
description: An input for numerical values with a customizable range.
category: form
keywords:
  - number field
  - spinbutton
  - counter
links:
  - label: NumberInput
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/number-input
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/NumberInput.vue
---

## Usage

Use the `v-model` directive to control the value of the NumberInput.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: 5
---
::

::note
The `update:model-value` event runs as a typed number becomes valid and on every step, while `change` runs once the value is committed: on Enter, when focus leaves, or when a step key or button is released.
::

### Min / Max

Use the `min` and `max` props to set the minimum and maximum values of the NumberInput.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  min: 0
  max: 10
---
::

### Step

Use the `step` prop to set the step value of the NumberInput. Shift with an arrow key, Page Up or Page Down step by `large-step`, ten steps by default, and Alt with an arrow key by `small-step`, a tenth of a step by default.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  step: 2
  largeStep: 20
---
::

### Format

Use the `format` prop to format the value with the options of [`Intl.NumberFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options). Typed text in that format is read back as a number.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 0.25
  step: 0.01
  format:
    style: 'percent'
---
::

### Locale

The value is formatted in the locale set with [`provideLocale`](/docs/getting-started/integrations/i18n/nuxt#locale). Use the `locale` prop to format it in another one.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 1234.5
  locale: 'de-DE'
---
::

### Wheel

Use the `wheel` prop to step the value with the mouse wheel while the input is focused.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  wheel: true
---
::

### Orientation

Use the `orientation` prop to change the orientation of the NumberInput.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  orientation: vertical
---
::

### Placeholder

Use the `placeholder` prop to set a placeholder text.

::component-code
---
props:
  placeholder: 'Enter a number'
---
::

### Color

Use the `color` prop to change the ring color when the NumberInput is focused.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  color: neutral
  highlight: true
---
::

### Variant

Use the `variant` prop to change the variant of the NumberInput.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  variant: subtle
  color: neutral
  highlight: false
---
::

### Size

Use the `size` prop to change the size of the NumberInput.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  size: xl
---
::

### Disabled

Use the `disabled` prop to disable the NumberInput.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  disabled: true
---
::

### Read-only

Use the `read-only` prop to show the value without letting it change. The value can still be selected and copied, and it is still submitted with a form.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  readOnly: true
---
::

### Increment / Decrement

Use the `increment` and `decrement` props to customize the increment and decrement buttons with any [Button](/docs/components/button) props. Defaults to `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}.

::component-code
---
prettier: true
ignore:
  - modelValue
  - increment.size
  - increment.color
  - increment.variant
  - decrement.size
  - decrement.color
  - decrement.variant
external:
  - modelValue
props:
  modelValue: 5
  increment:
    color: neutral
    variant: solid
    size: xs
  decrement:
    color: neutral
    variant: solid
    size: xs
---
::

### Increment / Decrement Icons

Use the `increment-icon` and `decrement-icon` props to customize the buttons [Icon](/docs/components/icon). Defaults to `i-lucide-plus` / `i-lucide-minus`.

::component-code
---
prettier: true
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 5
  incrementIcon: 'i-lucide-arrow-right'
  decrementIcon: 'i-lucide-arrow-left'
---
::

## Examples

### With decimal format

Use the `format` prop to customize the format of the value.

::component-example
---
name: 'number-input-decimal-example'
---
::

### With percentage format

Use the `format` prop with `style: 'percent'` to customize the format of the value.

::component-example
---
name: 'number-input-percentage-example'
---
::

### With currency format

Use the `format` prop with `style: 'currency'` to customize the format of the value.

::component-example
---
name: 'number-input-currency-example'
---
::

### With a unit

Use the `#leading` and `#trailing` slots to display a unit that `format` doesn't cover. It stays out of the value, so name the unit in the label of the input for screen readers. Both slots get the `state` of the input: its `value`, `disabled`, `readOnly`, `required` and `scrubbing`.

::component-example
---
name: 'number-input-unit-example'
---
::

### Without buttons

You can use the `increment` and `decrement` props to control visibility of the buttons.

::component-example
---
name: 'number-input-without-buttons-example'
---
::

### Within a Field

You can use the NumberInput within a [Field](/docs/components/field) component to display a label, help text or a required indicator.

::component-example
---
name: 'number-input-field-example'
---
::

### With slots

Use the `#increment` and `#decrement` slots to customize the buttons. An element you put there becomes the button, and the slots get `{ atBound, disabled }`.

::component-example
---
name: 'number-input-slots-example'
---
::

### Control the value

Use the `v-model` directive or the `model-value` prop to control the value. The `value-change` event receives the new value and its `details`, with the `reason` of the change. Call `details.cancel()` to keep the current value. The `value-commit` event runs once the value is committed.

:component-example{name="number-input-value-change-example"}

### In a form

Use the `name` prop to submit the value with a form, as a hidden input next to the visible one. A form reset restores the default value.

:component-example{name="number-input-form-example"}

### With a controller

Every NumberInput has a controller, exposed through a template ref, to change or focus it from other controls. `increment()` and `decrement()` step the value, by `large-step` with `{ large: true }`, and `setValue()` sets it.

::component-example
---
collapse: true
name: 'number-input-controller-example'
---
::

::tip
You can also pass your own `createNumberInputController()` to the `controller` prop, to share it.
::

## Parts

The NumberInput renders its buttons from its props. To arrange the DOM yourself, for example to drag the value with a scrub area, import its parts from `@nuxt/ui/number-input`. Each one comes with the classes of the NumberInput theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/number-input) of the same name.

::component-example
---
collapse: true
name: 'number-input-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `NumberInput`{lang="ts-type"} | A `div`, with the hidden input a form submits. Takes the variants of the theme, `ui` and `class`. |
| `NumberInputGroup`{lang="ts-type"} | The box, a `div` with the `group` role. |
| `NumberInputControl`{lang="ts-type"} | The text `input`. Give it the accessible name. |
| `NumberInputIncrement`{lang="ts-type"}, `NumberInputDecrement`{lang="ts-type"} | A [Button](/docs/components/button), with the icon of its step. |
| `NumberInputLeading`{lang="ts-type"}, `NumberInputTrailing`{lang="ts-type"} | A `span` before or after the input in the box. |
| `NumberInputScrubArea`{lang="ts-type"} | A `span` that changes the value as the pointer drags across it, with a resize pointer. |
| `NumberInputScrubAreaCursor`{lang="ts-type"} | The cursor shown while scrubbing, inside the scrub area. |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attributes" target="_blank"}
This component also supports all native `<input>` HTML attributes.
::

### Slots

:component-slots

### Emits

:component-emits

The `value-change` and `value-commit` events receive the value and its `details`: the `reason`, the DOM `event` and, on `value-change`, a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `input-change`{lang="ts-type"} | A typed number became valid. |
| `input-commit`{lang="ts-type"} | Enter, or focus leaving, committed what was typed. |
| `step-key`{lang="ts-type"} | An arrow key, Page Up, Page Down, Home or End. |
| `increment-press`{lang="ts-type"}, `decrement-press`{lang="ts-type"} | A step button was pressed or held. |
| `wheel`{lang="ts-type"} | The mouse wheel, with `wheel`. |
| `scrub`{lang="ts-type"} | A drag on a scrub area. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the value, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| null>`{lang="ts-type"} |
| `controller`{lang="ts-type"} | `NumberInputController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `increment()`, `decrement()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
