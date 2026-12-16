---
title: PasswordInput
description: An input to enter a password, with a button to show it.
category: form
keywords:
  - password
  - show password
  - reveal
links:
  - label: PasswordInput
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/password-input
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/PasswordInput.vue
---

## Usage

Use the `v-model` directive to control the value of the PasswordInput.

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

Use the `default-value` prop to set the initial value when you do not need to control its state. A form reset restores it, or empties the password without one.

::component-code
---
ignore:
  - defaultValue
props:
  defaultValue: 'hunter2'
---
::

### Placeholder

Use the `placeholder` prop to set a placeholder text.

::component-code
---
props:
  placeholder: 'Enter your password'
---
::

### Auto Complete

Use the `auto-complete` prop to tell password managers which password this is. Defaults to `current-password`, set it to `new-password` on a sign up or a password change form.

::component-code
---
items:
  autoComplete:
    - current-password
    - new-password
props:
  autoComplete: 'new-password'
---
::

### Visible

Use the `default-visible` prop to show the password at first, or `v-model:visible` to control it. The password hides again when its form is submitted, so the browser offers to save it.

::component-code
---
ignore:
  - defaultValue
props:
  defaultVisible: true
  defaultValue: 'hunter2'
---
::

### Toggle

Use the `toggle` prop to customize the button that shows and hides the password. It takes the props of a [Button](/docs/components/button). Set it to `false` to hide it.

::component-code
---
props:
  toggle:
    color: 'primary'
    variant: 'link'
---
::

### Toggle Icons

Use the `show-icon` and `hide-icon` props to change the icons of the toggle. Defaults to `appConfig.ui.icons.eye` and `appConfig.ui.icons.eyeOff`.

::component-code
---
ignore:
  - defaultValue
props:
  showIcon: 'i-lucide-lock-open'
  hideIcon: 'i-lucide-lock'
  defaultValue: 'hunter2'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize these icons globally in your `app.config.ts` under `ui.icons.eye` and `icons.eyeOff` keys.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize these icons globally in your `vite.config.ts` under `icons.eye` and `icons.eyeOff` keys.
:::
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) before the input.

::component-code
---
props:
  icon: 'i-lucide-key-round'
---
::

### Color

Use the `color` prop to change the ring color when the PasswordInput is focused.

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

Use the `variant` prop to change the variant of the PasswordInput.

::component-code
---
props:
  color: neutral
  variant: subtle
  highlight: false
---
::

### Size

Use the `size` prop to change the size of the PasswordInput.

::component-code
---
props:
  size: xl
---
::

### Disabled

Use the `disabled` prop to disable the PasswordInput.

::component-code
---
props:
  disabled: true
---
::

### Read-only

Use the `read-only` prop to make the PasswordInput read-only. The toggle still shows the password.

::component-code
---
ignore:
  - defaultValue
props:
  readOnly: true
  defaultValue: 'password'
---
::

## Examples

### Within a Field

Wrap the PasswordInput in a [Field](/docs/components/field) to give it a label, a description and an error. The Field's label names the input.

:component-example{name="password-input-field-example"}

### With Caps Lock warning

The `leading` and `trailing` slots receive the `state` of the input, with `capsLock` while Caps Lock is on and the input has focus.

:component-example{name="password-input-caps-lock-example"}

### With strength indicator

You can use the [Progress](/docs/components/progress) component to display the password strength.

::component-example
---
collapse: true
name: 'password-input-strength-indicator-example'
---
::

### With a controller

Every PasswordInput has a controller, exposed through a template ref, to fill, show or focus it from other controls.

::component-example
---
collapse: true
name: 'password-input-controller-example'
---
::

::tip
You can also pass your own `createPasswordInputController()` to the `controller` prop, to share it.
::

Inside a [Form](/docs/components/form), a value set through the controller, by your code or by an agent, is validated right away.

## Parts

The PasswordInput renders its icon and its toggle from its props. To arrange the DOM yourself, import its parts from `@nuxt/ui/password-input`. Each one comes with the classes of the PasswordInput theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/password-input) of the same name.

::component-example
---
collapse: true
name: 'password-input-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `PasswordInput`{lang="ts-type"} | The box, a `div`. Takes the variants of the theme, `ui` and `class`. |
| `PasswordInputControl`{lang="ts-type"} | The native `input`. Give it the accessible name. |
| `PasswordInputToggle`{lang="ts-type"} | A [Button](/docs/components/button), with the eye icon of its state. |
| `PasswordInputLeading`{lang="ts-type"}, `PasswordInputTrailing`{lang="ts-type"} | A `span` before or after the input in the box. |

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

The `value-change` and `visible-change` events receive the new value and its `details`: the `reason`, the DOM `event` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `input-change`{lang="ts-type"} | Typing, or a password manager's fill. |
| `toggle-press`{lang="ts-type"} | The toggle was pressed. |
| `form-submit`{lang="ts-type"} | The form was submitted, which hides a shown password. |
| `page-hide`{lang="ts-type"} | The page was hidden, which hides a shown password. |
| `reset`{lang="ts-type"} | A form reset. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| undefined>`{lang="ts-type"} |
| `controller`{lang="ts-type"} | `PasswordInputController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `clear()`, `isVisible()`, `setVisible(visible)`, `toggleVisible()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
