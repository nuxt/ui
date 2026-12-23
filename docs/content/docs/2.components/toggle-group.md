---
title: ToggleGroup
description: A set of buttons that can be pressed on or off.
category: element
keywords:
  - segmented control
  - button group
  - toggle buttons
links:
  - label: ToggleGroup
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/toggle
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/ToggleGroup.vue
navigation.badge: New
---

## Usage

Use the `v-model` directive to control the pressed items of the ToggleGroup. The value is always an array of strings, with one item at most unless `multiple` is set.

::component-code
---
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
externalTypes:
  - ToggleGroupItem[]
props:
  modelValue:
    - 'left'
  items:
    - value: 'left'
      icon: 'i-lucide-align-left'
      aria-label: 'Align left'
    - value: 'center'
      icon: 'i-lucide-align-center'
      aria-label: 'Align center'
    - value: 'right'
      icon: 'i-lucide-align-right'
      aria-label: 'Align right'
---
::

Use the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - defaultValue
  - items
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  defaultValue:
    - 'left'
  items:
    - value: 'left'
      icon: 'i-lucide-align-left'
      aria-label: 'Align left'
    - value: 'center'
      icon: 'i-lucide-align-center'
      aria-label: 'Align center'
    - value: 'right'
      icon: 'i-lucide-align-right'
      aria-label: 'Align right'
---
::

### Items

Use the `items` prop as an array of objects that accept the [Button](/docs/components/button) props except the link ones, plus a `value` that defaults to the index as a string:

- `value?: string`{lang="ts-type"}
- `label?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `aria-label?: string`{lang="ts-type"}
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: ButtonProps['ui']`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

An icon that points a way, like a start or end alignment, should flip in right-to-left text. Give its item `ui: { leadingIcon: 'rtl:-scale-x-100' }`, or set `mirror` on a `ToggleIcon` in the [parts](#parts).

::component-code
---
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

### Multiple

Use the `multiple` prop to allow several items to be pressed at once.

::component-code
---
prettier: true
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  multiple: true
  defaultValue:
    - 'bold'
    - 'italic'
  items:
    - value: 'bold'
      icon: 'i-lucide-bold'
      aria-label: 'Toggle bold'
    - value: 'italic'
      icon: 'i-lucide-italic'
      aria-label: 'Toggle italic'
    - value: 'underline'
      icon: 'i-lucide-underline'
      aria-label: 'Toggle underline'
---
::

### Deselectable

Set the `deselectable` prop to `false` to keep one item pressed: pressing the pressed item then does nothing. Defaults to `true`.

::component-code
---
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  deselectable: false
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the ToggleGroup. Defaults to `horizontal`. It also sets the arrow keys that move focus between the items, which wraps around the ends unless the `loop` prop is `false`.

::component-code
---
items:
  orientation:
    - horizontal
    - vertical
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  orientation: 'vertical'
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

### Attached

Use the `attached` prop to attach the items together, like in a [ButtonGroup](/docs/components/button-group).

::component-code
---
items:
  variant:
    - solid
    - outline
    - soft
    - subtle
    - ghost
    - link
  activeVariant:
    - solid
    - outline
    - soft
    - subtle
    - ghost
    - link
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  attached: true
  variant: outline
  activeVariant: subtle
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

### Color

Use the `color` and `active-color` props to set the color of the items when not pressed and when pressed. Defaults to `neutral` and `primary`.

::component-code
---
items:
  color:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
  activeColor:
    - primary
    - secondary
    - success
    - info
    - warning
    - error
    - neutral
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  color: neutral
  activeColor: neutral
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

### Variant

Use the `variant` and `active-variant` props to set the variant of the items when not pressed and when pressed. Defaults to `ghost` and `soft`.

::component-code
---
items:
  variant:
    - solid
    - outline
    - soft
    - subtle
    - ghost
    - link
  activeVariant:
    - solid
    - outline
    - soft
    - subtle
    - ghost
    - link
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  variant: outline
  activeVariant: subtle
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

### Size

Use the `size` prop to set the size of the items.

::component-code
---
items:
  size:
    - xs
    - sm
    - md
    - lg
    - xl
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  size: xl
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

### Disabled

Use the `disabled` prop to disable the ToggleGroup. An item takes its own `disabled` too. A disabled item stays reachable with the arrow keys and reports `aria-disabled`, but ignores presses.

::component-code
---
ignore:
  - items
  - defaultValue
external:
  - items
externalTypes:
  - ToggleGroupItem[]
props:
  disabled: true
  defaultValue:
    - 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

## Examples

### Control the pressed items

Use the `v-model` directive or the `model-value` prop to control the pressed items. The `value-change` event receives the new value and its `details`. Call `details.cancel()` to keep the current value, `v-model` then keeps its value.

:component-example{name="toggle-group-value-change-example"}

### With a controller

Every ToggleGroup has a controller, exposed through a template ref, to change it from anywhere. `setValue()` and `toggle(value)` run `value-change` with the `imperative` reason, and return `false` when the change is canceled.

::component-example
---
collapse: true
name: 'toggle-group-controller-example'
---
::

::tip
You can also pass your own `createToggleGroupController()` to the `controller` prop, to share it.
::

::note
A ToggleGroup doesn't submit a value with a form. Use a [CheckboxGroup](/docs/components/checkbox-group) or a [RadioGroup](/docs/components/radio-group) for a form choice.
::

## Parts

The ToggleGroup renders its toggles from its `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/toggle`. Each one comes with the classes of the ToggleGroup theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/toggle) of the same name.

::component-example
---
collapse: true
name: 'toggle-group-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `ToggleGroup`{lang="ts-type"} | A `div` with the `group` role. Takes `orientation`, `button-group`, `ui` and `class`. Give it the accessible name. |
| `Toggle`{lang="ts-type"} | A [Button](/docs/components/button), with its `value`. A [Toggle](/docs/components/toggle) works inside a `ToggleGroup` too. |
| `ToggleIcon`{lang="ts-type"} | A `span` around an icon, sized like the icon of a Button and flipped in right-to-left text with `mirror`. |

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

The `value-change` event receives the new value and its `details`: the `reason` (`item-press`{lang="ts-type"} or `imperative`{lang="ts-type"}), the DOM `event` and a `cancel()` function.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `ToggleGroupController`{lang="ts-type"}, with `getValue()`, `setValue(value)`, `isPressed(value)`, `toggle(value)` and `focus(value?)` |

## Theme

:component-theme

## Changelog

:component-changelog
