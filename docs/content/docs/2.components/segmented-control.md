---
title: SegmentedControl
description: A row of buttons to pick one of a few options, with an indicator that slides to the choice.
category: form
keywords:
  - segmented control
  - segmented button
  - toggle buttons
links:
  - label: SegmentedControl
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/segmented-control
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/SegmentedControl.vue
---

## Usage

Use the `v-model` directive to control the value of the SegmentedControl, or the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  defaultValue: 'week'
  items:
    - label: 'Day'
      value: 'day'
    - label: 'Week'
      value: 'week'
    - label: 'Month'
      value: 'month'
---
::

::tip
The SegmentedControl is a radio group, for one value from a few options. Use [Tabs](/docs/components/tabs) to switch between panels, and a [ToggleGroup](/docs/components/toggle-group) to press several buttons at once.
::

### Items

Use the `items` prop as an array of strings or objects with the following properties:

- `label?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- `disabled?: boolean`{lang="ts-type"}
- [`aria-label?: string`{lang="ts-type"}](#icon-only)
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, icon?: ClassNameValue, label?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  defaultValue: 'grid'
  items:
    - label: 'List'
      icon: 'i-lucide-list'
      value: 'list'
    - label: 'Grid'
      icon: 'i-lucide-layout-grid'
      value: 'grid'
    - label: 'Board'
      icon: 'i-lucide-kanban'
      value: 'board'
---
::

::note
A string is both the label and the value of its item. An object without a `value` takes its index as a string.
::

### Icon only

Give each item an `aria-label` when it only shows an icon, and use the `square` prop to give the items equal padding on all sides.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  defaultValue: 'grid'
  square: true
  items:
    - icon: 'i-lucide-list'
      aria-label: 'List'
      value: 'list'
    - icon: 'i-lucide-layout-grid'
      aria-label: 'Grid'
      value: 'grid'
    - icon: 'i-lucide-kanban'
      aria-label: 'Board'
      value: 'board'
---
::

### Indicator

Use the `indicator` prop to make the indicator follow the item under the pointer with `follow-hover`. It goes back to the checked item when the pointer leaves the control.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  defaultValue: 'week'
  indicator:
    followHover: true
  items:
    - Day
    - Week
    - Month
---
::

### Color

Use the `color` prop to change the color of the checked item.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  color: neutral
  defaultValue: 'Week'
  items:
    - Day
    - Week
    - Month
---
::

### Size

Use the `size` prop to change the size of the SegmentedControl.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  size: xl
  defaultValue: 'Week'
  items:
    - Day
    - Week
    - Month
---
::

### Orientation

Use the `orientation` prop to stack the items. Arrow keys on both axes move between them either way. Defaults to `horizontal`.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  orientation: vertical
  defaultValue: 'Middle'
  items:
    - Top
    - Middle
    - Bottom
---
::

### Loop

Arrow keys wrap from the last item to the first. Set the `loop` prop to `false` to stop at the ends.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  loop: false
  defaultValue: 'Week'
  items:
    - Day
    - Week
    - Month
---
::

### Disabled

Use the `disabled` prop to disable the SegmentedControl, or `disabled` on an item to skip it. Arrow keys pass disabled items.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  disabled: true
  defaultValue: 'Week'
  items:
    - Day
    - Week
    - Month
---
::

### Read-only

Use the `read-only` prop to keep the value while still letting people focus the items. Arrow keys move focus without checking anything, and the value is still submitted with a form.

::component-code
---
ignore:
  - items
  - defaultValue
props:
  readOnly: true
  defaultValue: 'Week'
  items:
    - Day
    - Week
    - Month
---
::

## Examples

### Within a Field

You can use the SegmentedControl within a [Field](/docs/components/field) component, whose label names it.

::component-example
---
name: 'segmented-control-field-example'
---
::

### Within a Toolbar

You can use the SegmentedControl in the default slot of a [Toolbar](/docs/components/toolbar). It joins the toolbar's tab stop: the arrow keys move between its items without checking them, and :kbd{value="enter"} or :kbd{value="space"} checks the focused one. A disabled toolbar disables it too.

::component-example
---
name: 'segmented-control-toolbar-example'
---
::

### With slots

Use the `#leading`, `#default` and `#trailing` slots to customize each item. They get `{ item, index, checked, disabled, readOnly, required }`, here to show a count after the label.

::component-example
---
name: 'segmented-control-slots-example'
---
::

### Control the value

Use the `v-model` directive or the `model-value` prop to control the value. The `value-change` event receives the new value and its `details`, with the `reason` of the change. Call `details.cancel()` to keep the current value.

:component-example{name="segmented-control-value-change-example"}

### In a form

Use the `name` prop to submit the checked value with a form. With `required`, the form won't submit until an item is checked. A form reset restores the default value.

:component-example{name="segmented-control-form-example"}

### With a controller

Every SegmentedControl has a controller, exposed through a template ref, to change or focus it from other controls. `setValue()` checks an item, `getValue()` reads the value and `focus()` focuses the checked item.

::component-example
---
collapse: true
name: 'segmented-control-controller-example'
---
::

::tip
You can also pass your own `createSegmentedControlController()` to the `controller` prop, to share it.
::

## Parts

The SegmentedControl renders its items from the `items` prop. To arrange the DOM yourself, for example to show the label of the checked item only, import its parts from `@nuxt/ui/segmented-control`. Each one comes with the classes of the SegmentedControl theme, and the root, indicator and items take the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/segmented-control) of the same name.

::component-example
---
collapse: true
name: 'segmented-control-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `SegmentedControl`{lang="ts-type"} | A `div` with the `radiogroup` role. Takes the variants of the theme, `ui` and `class`. |
| `SegmentedControlIndicator`{lang="ts-type"} | A `span` that slides to the checked item. Takes `follow-hover`. |
| `SegmentedControlItem`{lang="ts-type"} | A `button` with the `radio` role. Give each one its `value`. Its slot gets the `checked` and `disabled` of the item. |
| `SegmentedControlIcon`{lang="ts-type"} | An [Icon](/docs/components/icon), inside an item. |
| `SegmentedControlLabel`{lang="ts-type"} | A `span` for the label, inside an item. |

::note
The module also exports `unstyled`, UI SDK's parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change` event receives the value and its `details`: the `reason`, the DOM `event` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | An item was pressed, or Space on it. |
| `list-navigation`{lang="ts-type"} | An arrow key. |
| `reset`{lang="ts-type"} | A form reset. |
| `restore`{lang="ts-type"} | The browser restored the value, like after going back. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `SegmentedControlController`{lang="ts-type"}, with `getValue()`, `setValue(value)` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
