---
description: An input element to toggle between checked and unchecked states.
category: form
keywords:
  - tickbox
  - check
  - boolean
links:
  - label: Checkbox
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/checkbox
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Checkbox.vue
---

## Usage

Use the `v-model` directive to control the checked state of the Checkbox. It holds `true`, `false` or `'indeterminate'`.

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

### Indeterminate

Use the `indeterminate` value in the `v-model` directive or `default-checked` prop to set the Checkbox to an [indeterminate state](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#indeterminate_state_checkboxes).

::component-code
---
ignore:
  - defaultChecked
props:
  defaultChecked: 'indeterminate'
---
::

### Indeterminate Icon

Use the `indeterminate-icon` prop to customize the indeterminate icon. Defaults to `i-lucide-minus`.

::component-code
---
ignore:
  - defaultChecked
props:
  defaultChecked: 'indeterminate'
  indeterminateIcon: 'i-lucide-plus'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.minus` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.minus` key.
:::
::

### Label

Use the `label` prop to set the label of the Checkbox.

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

Use the `description` prop to set the description of the Checkbox.

::component-code
---
ignore:
  - label
props:
  label: Check me
  description: 'This is a checkbox.'
---
::

### Icon

Use the `icon` prop to set the icon of the Checkbox when it is checked. Defaults to `i-lucide-check`.

::component-code
---
ignore:
  - label
  - defaultChecked
props:
  icon: 'i-lucide-heart'
  defaultChecked: true
  label: Check me
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.check` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.check` key.
:::
::

### Color

Use the `color` prop to change the color of the Checkbox.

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

Use the `variant` prop to change the variant of the Checkbox.

::component-code
---
ignore:
  - label
  - defaultChecked
props:
  color: 'primary'
  variant: 'card'
  defaultChecked: true
  label: Check me
---
::

### Size

Use the `size` prop to change the size of the Checkbox.

::component-code
---
ignore:
  - label
  - defaultChecked
props:
  size: xl
  variant: list
  defaultChecked: true
  label: Check me
---
::

### Indicator

Use the `indicator` prop to change the position or hide the indicator. Defaults to `start`.

::note
When `indicator` is `hidden`, the icon is displayed above the label instead.
::

::component-code
---
prettier: true
ignore:
  - label
  - icon
  - defaultChecked
props:
  indicator: 'hidden'
  variant: 'card'
  icon: 'i-lucide-heart'
  defaultChecked: true
  label: Check me
---
::

### Disabled

Use the `disabled` prop to disable the Checkbox. It can't be focused or changed, and isn't submitted.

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

Use the `read-only` prop to stop changes while keeping the Checkbox focusable and submitted. Use it for a setting managed somewhere else.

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

### Cancel a change

The `checked-change` event receives the new state and its `details`. Call `details.cancel()` to reject the change, `v-model` then keeps its value.

:component-example{name="checkbox-checked-change-example"}

### Within a Field

You can use the Checkbox within a [Field](/docs/components/field) component. Without a `label` of its own, the Field labels and describes the Checkbox. With one, the Checkbox keeps its label and the Field adds its description and error to it.

::component-example
---
name: 'checkbox-field-example'
---
::

### Within a form

Set `name` to include the Checkbox in a native form. A checked Checkbox submits its `value`, `on` by default, and an unchecked one submits nothing. Set `form` to the id of a form to join it from elsewhere on the page.

::component-example
---
collapse: true
name: 'checkbox-form-example'
---
::

### With a controller

Every Checkbox has a controller, exposed through a template ref, to change it or move focus to it from anywhere. `toggle()` and `setChecked()` run `checked-change` like a press, and return `false` when the change is canceled.

::component-example
---
collapse: true
name: 'checkbox-expose-example'
---
::

::tip
You can also pass your own `createCheckboxController()` to the `controller` prop, to share it.
::

## Parts

To arrange the DOM yourself, for example the label before the checkbox, import the parts of the Checkbox from `@nuxt/ui/checkbox`. Each one comes with the classes of the Checkbox theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/checkbox) of the same name.

::component-example
---
collapse: true
name: 'checkbox-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `CheckboxField`{lang="ts-type"} | UI SDK's `Field` around the checkbox, a `div`. Takes the variants of the theme, `ui` and `class`, and the size, color and highlight of a `Field` around it. |
| `CheckboxContainer`{lang="ts-type"} | A `div` around the checkbox. |
| `Checkbox`{lang="ts-type"} | A `button` with the `checkbox` role, and a hidden native input for forms. With a `#render` slot it binds to what you render, like a chip that reads `state.checked`. |
| `CheckboxIndicator`{lang="ts-type"} | A `span`, shown while the checkbox is checked or mixed. |
| `CheckboxIcon`{lang="ts-type"} | An `Icon`, in the indicator or above the label. |
| `CheckboxWrapper`{lang="ts-type"} | A `div` around the label and the description. |
| `CheckboxLabel`{lang="ts-type"} | The field's `label`, which names the checkbox. |
| `CheckboxDescription`{lang="ts-type"} | The field's `p`, which describes the checkbox. |

UI SDK wraps a `Checkbox` in a `label`. With these parts, that's a `CheckboxField` with a `CheckboxLabel`: the parts take their classes and their size from the `CheckboxField` around them, and a `Checkbox` without one has no class.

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
| `press`{lang="ts-type"} | The Checkbox or its label was pressed, or :kbd{value="space"} was pressed. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the state, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `CheckboxController`{lang="ts-type"}, with `toggle()`, `setChecked(checked)`, `getChecked()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
