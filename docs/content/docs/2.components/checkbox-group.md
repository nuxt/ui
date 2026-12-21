---
title: CheckboxGroup
description: A set of checkboxes to select multiple options from a list.
category: form
keywords:
  - multi select
  - checklist
links:
  - label: Checkbox
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/checkbox
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/CheckboxGroup.vue
---


## Usage

Use the `v-model` directive to control the value of the CheckboxGroup or the `default-value` prop to set the initial value when you do not need to control its state. The value is an array of strings, in the order of the items.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
props:
  modelValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Items

Use the `items` prop as an array of strings, each one its label and its value:

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
props:
  modelValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

You can also pass an array of objects with the following properties:

- `label?: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- `disabled?: boolean`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](#indicator)
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, container?: ClassNameValue, checkbox?: ClassNameValue, indicator?: ClassNameValue, icon?: ClassNameValue, wrapper?: ClassNameValue, label?: ClassNameValue, description?: ClassNameValue }`{lang="ts-type"}

The `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to, its row. Its `aria-*` attributes go to its checkbox, which they name and describe.

::component-code
---
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
externalTypes:
  - CheckboxGroupItem[]
props:
  modelValue:
    - 'system'
  items:
    - label: 'System'
      description: 'Matches your device settings.'
      value: 'system'
    - label: 'Light'
      description: 'Always uses the light theme.'
      value: 'light'
    - label: 'Dark'
      description: 'Always uses the dark theme.'
      value: 'dark'
---
::

::caution
When using objects, you need to reference the `value` property of the object in the `v-model` directive or the `default-value` prop. An item without a `value` takes its index as a string.
::

### Legend

Use the `legend` prop to set the legend of the CheckboxGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  legend: 'Theme'
  defaultValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Color

Use the `color` prop to change the color of the CheckboxGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
items:
  color:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
props:
  color: neutral
  defaultValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Variant

Use the `variant` prop to change the variant of the CheckboxGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
externalTypes:
  - CheckboxGroupItem[]
items:
  color:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
  variant:
    - list
    - card
    - table
props:
  color: 'primary'
  variant: 'card'
  defaultValue:
    - 'system'
  items:
    - label: 'System'
      value: 'system'
      description: 'Matches your device settings.'
    - label: 'Light'
      value: 'light'
      description: 'Always uses the light theme.'
    - label: 'Dark'
      value: 'dark'
      description: 'Always uses the dark theme.'
---
::

### Size

Use the `size` prop to change the size of the CheckboxGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
items:
  variant:
    - list
    - card
    - table
props:
  size: 'xl'
  variant: 'list'
  defaultValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the CheckboxGroup. Defaults to `vertical`.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
items:
  variant:
    - list
    - card
    - table
props:
  orientation: 'horizontal'
  variant: 'list'
  defaultValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Indicator

Use the `indicator` prop to change the position or hide the indicator. Defaults to `start`.

::note
An item's `icon` replaces the check mark while the indicator is visible, and is displayed above the label when it is `hidden`.
::

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
externalTypes:
  - CheckboxGroupItem[]
items:
  indicator:
    - start
    - end
    - hidden
  variant:
    - list
    - card
    - table
props:
  indicator: 'hidden'
  orientation: 'horizontal'
  variant: 'table'
  defaultValue:
    - 'System'
  items:
    - label: 'System'
      icon: 'i-lucide-monitor'
      value: 'System'
      class: 'w-20'
    - label: 'Light'
      icon: 'i-lucide-sun'
      class: 'w-20'
      value: 'Light'
    - label: 'Dark'
      icon: 'i-lucide-moon'
      class: 'w-20'
      value: 'Dark'
---
::

### Disabled

Use the `disabled` prop to disable the CheckboxGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  disabled: true
  defaultValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Select All

Use the `select-all` prop to render a first checkbox that checks or unchecks every enabled item. It shows mixed while some are checked, with the `indeterminate-icon` like a [Checkbox](/docs/components/checkbox#indeterminate-icon), and submits nothing itself. Pass an object to set its `label` and `description`.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  selectAll: true
  defaultValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Read Only

Use the `read-only` prop to stop changes while keeping the checkboxes focusable and submitted.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  readOnly: true
  defaultValue:
    - 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

## Examples

### Cancel a change

The `value-change` event receives the new value and its `details`. Call `details.cancel()` to reject the change, `v-model` then keeps its value.

:component-example{name="checkbox-group-value-change-example"}

### Within a form

Set `name` to include the CheckboxGroup in a native form. Each checked item submits its `value` under that name.

::component-example
---
collapse: true
name: 'checkbox-group-form-example'
---
::

### With custom fields

Type the items with `CheckboxGroupItem<{ ... }>`{lang="ts-type"} to add your own fields. They reach the `label` and `description` slots typed.

::component-example
---
collapse: true
name: 'checkbox-group-custom-fields-example'
---
::

### With a controller

Every CheckboxGroup has a controller, exposed through a template ref, to set its value or move focus to it from anywhere. `setValue()` runs `value-change` like a press, and returns `false` when the change is canceled.

::component-example
---
collapse: true
name: 'checkbox-group-expose-example'
---
::

::tip
You can also pass your own `createCheckboxGroupController()` to the `controller` prop, to share it.
::

## Parts

To arrange the DOM yourself, for example cards with an icon above each label, import the parts of the CheckboxGroup from `@nuxt/ui/checkbox-group`. Each one comes with the classes of the CheckboxGroup theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/checkbox) of the same name.

::component-example
---
collapse: true
name: 'checkbox-group-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `CheckboxGroup`{lang="ts-type"} | A `div` with the `group` role. Takes the variants of the theme, `ui` and `class`, and the size, color and highlight of a `Field` around it. |
| `CheckboxGroupFieldset`{lang="ts-type"} | A `fieldset` around the items. |
| `CheckboxGroupLegend`{lang="ts-type"} | A `legend`. Name the group with its `id` in `aria-labelledby`, or use `aria-label`. |

Each item is made of the parts of [`@nuxt/ui/checkbox`](/docs/components/checkbox#parts): a `Checkbox` with a `value` in a `CheckboxField`, which gives it its classes. Give each `CheckboxField` the variants of the items, like `variant` or `indicator`.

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

The `value-change` event receives the new value and its `details`: the `reason`, the DOM `event`, the `source` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | A checkbox or its label was pressed, or :kbd{value="space"} was pressed. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the state, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `CheckboxGroupController`{lang="ts-type"}, with `setValue(value)`, `getValue()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
