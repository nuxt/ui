---
description: An input element to enter text.
category: form
keywords:
  - text field
links:
  - label: Input
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/input
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Input.vue
---

## Usage

Use the `v-model` directive to control the value of the Input.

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

Use the `default-value` prop to set the initial value when you do not need to control its state. A form reset restores it.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: 'Nuxt UI'
---
::

### Type

Use the `type` prop to change the input type. Defaults to `text`.

Some types have been implemented in their own components such as [Checkbox](/docs/components/checkbox), [Radio](/docs/components/radio-group), [NumberInput](/docs/components/number-input) etc. and others have been styled like `file` for example.

With the [`clear`](#clear) prop, a `search` input shows our clear button in place of the browser's own. Without it, the browser's button stays.

::component-code
---
items:
  type:
    - text
    - number
    - password
    - search
    - file
props:
  type: 'file'
---
::

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#input_types" target="_blank"}
You can check all the available types on the MDN Web Docs.
::

### Placeholder

Use the `placeholder` prop to set a placeholder text.

::component-code
---
props:
  placeholder: 'Search...'
---
::

### Color

Use the `color` prop to change the ring color when the Input is focused.

::component-code
---
ignore:
  - placeholder
props:
  color: neutral
  highlight: true
  placeholder: 'Search...'
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Variant

Use the `variant` prop to change the variant of the Input.

::component-code
---
ignore:
  - placeholder
props:
  color: neutral
  variant: subtle
  highlight: false
  placeholder: 'Search...'
---
::

### Size

Use the `size` prop to change the size of the Input.

::component-code
---
ignore:
  - placeholder
props:
  size: xl
  placeholder: 'Search...'
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the Input.

::component-code
---
prettier: true
ignore:
  - placeholder
props:
  icon: 'i-lucide-search'
  size: md
  variant: outline
  placeholder: 'Search...'
---
::

Use the `leading` and `trailing` props to set the icon position or the `leading-icon` and `trailing-icon` props to set a different icon for each position.

::component-code
---
prettier: true
ignore:
  - placeholder
props:
  trailingIcon: i-lucide-at-sign
  placeholder: 'Enter your email'
  size: md
---
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the Input.

::component-code
---
prettier: true
ignore:
  - placeholder
  - avatar.loading
props:
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  size: md
  variant: outline
  placeholder: 'Search...'
---
::

### Loading

Use the `loading` prop to show a loading icon on the Input.

::component-code
---
ignore:
  - placeholder
props:
  loading: true
  trailing: false
  placeholder: 'Search...'
---
::

### Loading Icon

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
ignore:
  - placeholder
props:
  loading: true
  loadingIcon: 'i-lucide-loader'
  placeholder: 'Search...'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.loading` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.loading` key.
:::
::

### Clear

Use the `clear` prop to display a clear button while the Input holds text. Pressing it empties the value and focuses the Input. :kbd{value="escape"} clears it too.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: 'Click to clear'
  clear: true
---
::

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
ignore:
  - modelValue
  - clear.color
external:
  - modelValue
props:
  modelValue: 'Click to clear'
  clear:
    color: 'error'
---
::

### Clear Icon

Use the `clear-icon` prop to customize the clear button icon. Defaults to `i-lucide-x`.

::component-code
---
ignore:
  - modelValue
  - clear
external:
  - modelValue
props:
  modelValue: 'Click to clear'
  clear: true
  clearIcon: 'i-lucide-circle-x'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.close` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.close` key.
:::
::

### Disabled

Use the `disabled` prop to disable the Input.

::component-code
---
ignore:
  - placeholder
props:
  disabled: true
  placeholder: 'Search...'
---
::

### Read-only

Use the `read-only` prop to make the Input read-only. It can still be focused, selected and submitted.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: 'nuxt.com/ui'
---
::

## Examples

### With clear button

Use the `clear` prop next to a trailing icon. The clear button comes first in the `#trailing` slot.

::component-example
---
name: 'input-clear-button-example'
---
::

### With copy button

You can put a [Button](/docs/components/button) inside the `#trailing` slot to copy the value to the clipboard.

::component-example
---
name: 'input-copy-button-example'
---
::

::tip{to="/docs/components/password-input"}
For a password, use the [PasswordInput](/docs/components/password-input) component. It has a button to show the password, hides it again when the form is submitted, and tells password managers which password it is.
::

### With character limit

You can use the `#trailing` slot to add a character limit to the Input.

::component-example
---
name: 'input-character-limit-example'
---
::

### With keyboard shortcut

You can use the [Kbd](/docs/components/kbd) component inside the `#trailing` slot to add a keyboard shortcut to the Input.

::component-example
---
name: 'input-kbd-example'
---
::

::note{to="/docs/composables/define-shortcuts"}
This example uses the `defineShortcuts` composable to focus the Input when the :kbd{value="/"} key is pressed.
::

### With mask

There's no built-in support for masks, but you can use libraries like [maska](https://github.com/beholdr/maska) to mask the Input.

::component-example
---
name: 'input-mask-example'
---
::

### With floating label

You can use the `#default` slot to add a floating label to the Input.

::component-example
---
name: 'input-floating-label-example'
---
::

### Within a Field

You can use the Input within a [Field](/docs/components/field) component to display a label, help text, required indicator, etc. The Field labels and describes the Input. Set `required` on the Input: the Field reads it from there.

::component-example
---
name: 'input-field-example'
---
::

::tip{to="/docs/components/form"}
It also provides validation and error handling when used within a **Form** component.
::

### Within a ButtonGroup

You can use the Input within a [ButtonGroup](/docs/components/button-group) component to group multiple elements together.

::component-example
---
name: 'input-button-group-example'
---
::

### As a phone number input

You can use the Input within a [ButtonGroup](/docs/components/button-group) component alongside a [Select](/docs/components/select) to create a phone number input with country code selection.

::component-example
---
collapse: true
name: 'input-phone-number-example'
---
::

### Control the value

Use the `v-model` directive or the `model-value` prop to control the value. The `value-change` event receives the new text and its `details`, with the `reason` of the change. Call `details.cancel()` to keep the current text, here to only accept digits.

:component-example{name="input-value-change-example"}

### With a controller

Every Input has a controller, exposed through a template ref, to change or focus it from other controls. `setValue()` sets the text as if the user typed it and `clear()` empties it.

::component-example
---
collapse: true
name: 'input-controller-example'
---
::

::tip
You can also pass your own `createInputController()` to the `controller` prop, to share it.
::

Inside a [Form](/docs/components/form), a value set through the controller, by your code or by an agent, is validated right away.

## Parts

The Input renders its icons and its clear button from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/input`. Each one comes with the classes of the Input theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/input) of the same name.

::component-example
---
collapse: true
name: 'input-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `InputGroup`{lang="ts-type"} | The box, a `div`. A press on its text or icons focuses the input. Takes the variants of the theme, `ui` and `class`. |
| `Input`{lang="ts-type"} | The native `input`. Give it the accessible name. |
| `InputClear`{lang="ts-type"} | A [Button](/docs/components/button), shown while there is text to clear. |
| `InputLeading`{lang="ts-type"}, `InputTrailing`{lang="ts-type"} | A `span` before or after the input in the box. |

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

The `value-change` event receives the text and its `details`: the `reason`, the DOM `event` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `input-change`{lang="ts-type"} | Typing, pasting or dropping changed the text. |
| `clear-press`{lang="ts-type"} | The clear button or :kbd{value="escape"} emptied it. |
| `reset`{lang="ts-type"} | A form reset. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| undefined>`{lang="ts-type"} |
| `controller`{lang="ts-type"} | `InputController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `clear()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
