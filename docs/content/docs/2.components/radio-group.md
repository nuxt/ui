---
title: RadioGroup
description: A set of radio buttons to select a single option from a list.
category: form
keywords:
  - radio buttons
  - single choice
links:
  - label: Radio
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/radio
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/RadioGroup.vue
---

## Usage

Use the `v-model` directive to control the value of the RadioGroup or the `default-value` prop to set the initial value when you do not need to control its state. The value is a string, or `null` when nothing is checked.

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
  modelValue: 'System'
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
  modelValue: 'System'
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
- `ui?: { item?: ClassNameValue, container?: ClassNameValue, radio?: ClassNameValue, indicator?: ClassNameValue, wrapper?: ClassNameValue, label?: ClassNameValue, icon?: ClassNameValue, description?: ClassNameValue }`{lang="ts-type"}

The `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to, its row. Its `aria-*` attributes go to its radio, which they name and describe.

::component-code
---
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
externalTypes:
  - RadioGroupItem[]
props:
  modelValue: 'system'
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

Use the `legend` prop to set the legend of the RadioGroup.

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
  defaultValue: 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Color

Use the `color` prop to change the color of the RadioGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  color: neutral
  defaultValue: 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Variant

Use the `variant` prop to change the variant of the RadioGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
externalTypes:
  - RadioGroupItem[]
props:
  color: 'primary'
  variant: 'card'
  defaultValue: 'system'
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

Use the `size` prop to change the size of the RadioGroup.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  size: 'xl'
  variant: 'list'
  defaultValue: 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the RadioGroup. Defaults to `vertical`. The arrow keys move along both axes either way.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  orientation: 'horizontal'
  variant: 'list'
  defaultValue: 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Indicator

Use the `indicator` prop to change the position or hide the indicator. Defaults to `start`.

::note
An item's `icon` is only displayed when `indicator` is `hidden`, above the label, since a radio has no icon inside its indicator.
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
  - RadioGroupItem[]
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
  defaultValue: 'System'
  items:
    - label: 'System'
      icon: 'i-lucide-monitor'
      value: 'System'
      class: 'w-20'
    - label: 'Light'
      icon: 'i-lucide-sun'
      value: 'Light'
      class: 'w-20'
    - label: 'Dark'
      icon: 'i-lucide-moon'
      value: 'Dark'
      class: 'w-20'
---
::

### Disabled

Use the `disabled` prop to disable the RadioGroup.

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
  defaultValue: 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Read Only

Use the `read-only` prop to stop changes while keeping the radios focusable and submitted.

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
  defaultValue: 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

### Loop

Use the `loop` prop to control whether the arrow keys wrap from the last radio to the first. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - defaultValue
  - items
external:
  - items
props:
  loop: false
  defaultValue: 'System'
  items:
    - 'System'
    - 'Light'
    - 'Dark'
---
::

## Examples

### Cancel a change

The `value-change` event receives the new value and its `details`. Call `details.cancel()` to reject the change, `v-model` then keeps its value.

:component-example{name="radio-group-value-change-example"}

### Within a Field

You can use the RadioGroup within a [Field](/docs/components/field) component. The label of the Field names the group in place of a `legend`, and a press on it moves the focus to the checked radio.

::component-example
---
name: 'radio-group-field-example'
---
::

### Within a form

Set `name` to include the RadioGroup in a native form. The checked radio submits its `value` under that name.

::component-example
---
collapse: true
name: 'radio-group-form-example'
---
::

### With custom fields

Type the items with `RadioGroupItem<{ ... }>`{lang="ts-type"} to add your own fields. They reach the `label` and `description` slots typed, with the `modelValue`.

::component-example
---
collapse: true
name: 'radio-group-custom-fields-example'
---
::

### With a controller

Every RadioGroup has a controller, exposed through a template ref, to set its value or move focus to it from anywhere. `setValue()` runs `value-change` like a press, and returns `false` when the change is canceled.

::component-example
---
collapse: true
name: 'radio-group-expose-example'
---
::

::tip
You can also pass your own `createRadioGroupController()` to the `controller` prop, to share it.
::

## Parts

To arrange the DOM yourself, for example a price at the end of each item, import the parts of the RadioGroup from `@nuxt/ui/radio-group`. Each one comes with the classes of the RadioGroup theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/radio) of the same name.

::component-example
---
collapse: true
name: 'radio-group-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `RadioGroup`{lang="ts-type"} | A `div` with the `radiogroup` role. Takes the variants of the theme, `ui` and `class`, and the size, color and highlight of a `Field` around it. |
| `RadioGroupFieldset`{lang="ts-type"} | A `fieldset` around the items. |
| `RadioGroupLegend`{lang="ts-type"} | A `legend`. Name the group with its `id` in `aria-labelledby`, or use `aria-label`. |
| `RadioGroupItem`{lang="ts-type"} | UI SDK's `Field` around a radio, a `div`. |
| `RadioGroupContainer`{lang="ts-type"} | A `div` around the radio. |
| `Radio`{lang="ts-type"} | A `button` with the `radio` role. Give each one its `value`. With a `#render` slot it binds to what you render, like a full-width button that reads `state.checked`. |
| `RadioIndicator`{lang="ts-type"} | A `span`, the dot. |
| `RadioGroupWrapper`{lang="ts-type"} | A `div` around the label and the description. |
| `RadioGroupLabel`{lang="ts-type"} | The field's `label`, which names the radio. |
| `RadioGroupDescription`{lang="ts-type"} | The field's `p`, which describes the radio. |
| `RadioGroupIcon`{lang="ts-type"} | An `Icon`, above the label when the indicator is hidden. |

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
| `item-press`{lang="ts-type"} | A radio or its label was pressed. |
| `list-navigation`{lang="ts-type"} | The arrow keys moved the selection. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the state, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `RadioGroupController`{lang="ts-type"}, with `setValue(value)`, `getValue()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
