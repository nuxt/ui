---
description: A control that toggles between two states.
category: form
keywords:
  - toggle
  - toggle switch
links:
  - label: Switch
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/switch
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Switch.vue
---

## Usage

Use the `v-model` directive to control the checked state of the Switch.

::component-code
---
ignore:
  - modelValue
external:
  - modelValue
props:
  modelValue: true
---
::

Use the `default-checked` prop to set the initial state when you do not need to control it. A form reset returns to it.

::component-code
---
ignore:
  - defaultChecked
props:
  defaultChecked: true
---
::

### Label

Use the `label` prop to set the label of the Switch.

::component-code
---
props:
  label: Check me
---
::

When using the `required` prop, an asterisk is added next to the label. It stays out of the accessible name.

::component-code
---
ignore:
  - label
props:
  required: true
  label: Check me
---
::

### Description

Use the `description` prop to set the description of the Switch.

::component-code
---
ignore:
  - label
props:
  label: Check me
  description: 'This is a switch.'
---
::

### Icon

Use the `checked-icon` and `unchecked-icon` props to set the icons of the Switch when checked and unchecked.

::component-code
---
prettier: true
ignore:
  - label
  - defaultChecked
props:
  uncheckedIcon: 'i-lucide-x'
  checkedIcon: 'i-lucide-check'
  defaultChecked: true
  label: Check me
---
::

### Color

Use the `color` prop to change the color of the Switch.

::component-code
---
ignore:
  - label
  - defaultChecked
props:
  color: neutral
  defaultChecked: true
  label: Check me
---
::

### Variant

Use the `variant` prop to change the variant of the Switch. With `card` and a `label`, a press anywhere on the card toggles it.

::component-code
---
ignore:
  - label
  - description
  - defaultChecked
props:
  variant: card
  defaultChecked: true
  label: Check me
  description: 'This is a switch.'
---
::

### Size

Use the `size` prop to change the size of the Switch.

::component-code
---
ignore:
  - label
  - defaultChecked
props:
  size: xl
  defaultChecked: true
  label: Check me
---
::

### Disabled

Use the `disabled` prop to disable the Switch. It can't be focused or changed, and isn't submitted.

::component-code
---
ignore:
  - label
props:
  disabled: true
  label: Check me
---
::

### Read Only

Use the `read-only` prop to stop changes while keeping the Switch focusable and submitted. Use it for a setting managed somewhere else.

::component-code
---
ignore:
  - label
  - defaultChecked
props:
  readOnly: true
  defaultChecked: true
  label: Check me
---
::

## Examples

### Save on toggle

Call `details.cancel()` in the `checked-change` event to keep the current state while a save runs. When it finishes, set the state through the controller with the `imperative` reason, and let that reason through.

::component-example
---
collapse: true
name: 'switch-save-example'
---
::

### Within a Field

You can use the Switch within a [Field](/docs/components/field) component. Without a `label` of its own, the Field labels and describes the Switch. With one, the Switch keeps its label and the Field adds its description and error to it.

::component-example
---
name: 'switch-field-example'
---
::

### Within a form

Set `name` to include the Switch in a native form. A Switch that is on submits its `value`, `on` by default, and one that is off submits nothing.

::component-example
---
collapse: true
name: 'switch-form-example'
---
::

### With a controller

Every Switch has a controller, exposed through a template ref, to change it or move focus to it from anywhere. `toggle()` and `setChecked()` run `checked-change` like a press, and return `false` when the change is canceled.

::component-example
---
collapse: true
name: 'switch-expose-example'
---
::

::tip
You can also pass your own `createSwitchController()` to the `controller` prop, to share it.
::

## Parts

To arrange the DOM yourself, for example the label before the switch, import the parts of the Switch from `@nuxt/ui/switch`. Each one comes with the classes of the Switch theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/switch) of the same name.

::component-example
---
collapse: true
name: 'switch-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `SwitchField`{lang="ts-type"} | UI SDK's `Field` around the switch, a `div`. Takes the variants of the theme, `ui` and `class`, and the size, color and highlight of a `Field` around it. |
| `SwitchContainer`{lang="ts-type"} | A `div` around the switch. |
| `Switch`{lang="ts-type"} | A `button` with the `switch` role, and a hidden native input for forms. |
| `SwitchThumb`{lang="ts-type"} | A `span`, the thumb. |
| `SwitchIcon`{lang="ts-type"} | An `Icon` in the thumb. Takes its `checked` or `unchecked` variant to show in that state. |
| `SwitchWrapper`{lang="ts-type"} | A `div` around the label and the description. |
| `SwitchLabel`{lang="ts-type"} | The field's `label`, which names the switch. |
| `SwitchDescription`{lang="ts-type"} | The field's `p`, which describes the switch. |

UI SDK wraps a `Switch` in a `label`. With these parts, that's a `SwitchField` with a `SwitchLabel`: the parts take their classes and their size from the `SwitchField` around them, and a `Switch` without one has no class.

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attributes" target="_blank"}
This component also supports all native `<button>` HTML attributes.
::

### Slots

:component-slots

### Emits

:component-emits

The `checked-change` event receives the new state and its `details`: the `reason`, the DOM `event`, the `source` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `press`{lang="ts-type"} | The Switch or its label was pressed, or :kbd{value="space"} was pressed. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the state, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `SwitchController`{lang="ts-type"}, with `toggle()`, `setChecked(checked)`, `getChecked()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
