---
title: OtpInput
description: An input to enter a one-time code, one character per slot.
category: form
keywords:
  - otp
  - one-time password
  - verification code
links:
  - label: OTPInput
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/otp-input
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/OtpInput.vue
---

## Usage

Use the `v-model` directive to control the value of the OtpInput. The code is a string.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: ''
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: '123'
---
::

### Max Length

Use the `max-length` prop to change the number of characters, one slot each. Defaults to `6`.

::component-code
---
props:
  maxLength: 4
---
::

### Pattern

Use the `pattern` prop to set which characters the OtpInput accepts: `digits`, `letters`, `alphanumeric`, or a regular expression each character must match, like `/[A-F0-9]/i`. Anything else typed or pasted is ignored. Defaults to `digits`.

::component-code
---
items:
  pattern:
    - digits
    - letters
    - alphanumeric
props:
  pattern: 'digits'
---
::

::tip
`input-mode` follows the `pattern`, so digits show a number pad on touch screens, and `auto-complete` defaults to `one-time-code`, so phones offer a code from a message. Set them to change that.
::

### Mask

Use the `mask` prop to show a dot in place of each character.

::component-code
---
ignore:
  - defaultValue
props:
  mask: true
  defaultValue: '12345'
---
::

::warning
The mask only changes what the slots show. The code stays in the input, where screen readers and the page can read it.
::

### Placeholder

Use the `placeholder` prop to set the character an empty slot shows.

::component-code
---
props:
  placeholder: '○'
---
::

### Separator

Use the `separator` prop to insert a separator between groups of slots. Pass a number to insert one after every Nth slot.

::component-code
---
ignore:
  - placeholder
props:
  separator: 3
  placeholder: '○'
---
::

You can also pass an array of positions to insert separators after specific slots.

::component-code
---
prettier: true
ignore:
  - placeholder
  - maxLength
  - separator
props:
  maxLength: 7
  separator: [3, 4]
  placeholder: '○'
---
::

### Color

Use the `color` prop to change the ring color when the OtpInput is focused.

::component-code
---
ignore:
  - placeholder
props:
  color: neutral
  highlight: true
  placeholder: '○'
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Variant

Use the `variant` prop to change the variant of the OtpInput.

::component-code
---
ignore:
  - placeholder
props:
  color: neutral
  variant: subtle
  highlight: false
  placeholder: '○'
---
::

### Size

Use the `size` prop to change the size of the OtpInput.

::component-code
---
ignore:
  - placeholder
props:
  size: xl
  placeholder: '○'
---
::

### Disabled

Use the `disabled` prop to disable the OtpInput.

::component-code
---
ignore:
  - placeholder
props:
  disabled: true
  placeholder: '○'
---
::

### Read-only

Use the `read-only` prop to make the OtpInput read-only. It can still be focused, copied and submitted.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: '123456'
---
::

## Examples

### With separator slot

Use the `separator` slot to customize the separator appearance.

::component-example
---
name: 'otp-input-separator-slot-example'
---
::

### Within a Field

Wrap the OtpInput in a [Field](/docs/components/field) to give it a label, a description and an error. The Field's label names the input.

:component-example{name="otp-input-field-example"}

### Within a form

Set `name` to include the code in a native form. With `required`, an empty code blocks the submit and a partial one fails as too short. A form reset empties it.

:component-example{name="otp-input-form-example"}

### Verify on complete

The `value-commit` event runs once every slot is filled, with the whole code. Use it to verify the code without a submit button.

:component-example{name="otp-input-value-commit-example"}

### With a controller

Every OtpInput has a controller, exposed through a template ref, to fill, clear or focus it from other controls.

::component-example
---
collapse: true
name: 'otp-input-controller-example'
---
::

::tip
You can also pass your own `createOTPInputController()` to the `controller` prop, to share it.
::

Inside a [Form](/docs/components/form), a value set through the controller, by your code or by an agent, is validated right away.

## Parts

The OtpInput renders its slots from `max-length` and `separator`. To arrange the DOM yourself, import its parts from `@nuxt/ui/otp-input`. Each one comes with the classes of the OtpInput theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/otp-input) of the same name.

::component-example
---
collapse: true
name: 'otp-input-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `OTPInput`{lang="ts-type"} | A `div`, with the one native input that holds the code. Takes the variants of the theme, `ui` and `class`. Give it the accessible name. |
| `OTPInputGroup`{lang="ts-type"} | A `div` around a run of slots. |
| `OTPInputSlot`{lang="ts-type"} | One character, at its `index`. It shows the character unless it has content. |
| `OTPInputSeparator`{lang="ts-type"} | A `div` between two groups. |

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

The `value-change` and `value-commit` events receive the code and its `details`: the `reason`, the DOM `event` and, on `value-change`, a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `input-change`{lang="ts-type"} | Typing, deleting, autofill or a code from the keyboard's suggestions. |
| `paste`{lang="ts-type"} | A paste. |
| `undo`{lang="ts-type"}, `redo`{lang="ts-type"} | The browser's undo and redo. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the value, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| undefined>`{lang="ts-type"} |
| `controller`{lang="ts-type"} | `OTPInputController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `clear()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
