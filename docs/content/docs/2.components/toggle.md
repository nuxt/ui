---
title: Toggle
description: A button that can be pressed on or off.
category: element
keywords:
  - toggle button
  - pressed button
links:
  - label: Toggle
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/toggle
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Toggle.vue
navigation.badge: New
---

## Usage

Use the `v-model` directive to control the pressed state of the Toggle.

::component-code
---
ignore:
  - modelValue
  - icon
  - aria-label
external:
  - modelValue
props:
  modelValue: true
  icon: i-lucide-bold
  aria-label: Toggle bold
---
::

Use the `default-pressed` prop to set the initial state when you do not need to control it.

::component-code
---
ignore:
  - defaultPressed
  - icon
  - aria-label
props:
  defaultPressed: true
  icon: i-lucide-bold
  aria-label: Toggle bold
---
::

::note
The Toggle component extends the [Button](/docs/components/button) component, so you can pass its properties such as `label`, `icon`, `size`, etc., except the link ones. It sets the `active` prop of the Button from its pressed state.
::

### Color

Use the `color` and `active-color` props to set the color of the Toggle when not pressed and when pressed. Defaults to `neutral` and `primary`.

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
  - label
  - defaultPressed
props:
  color: neutral
  activeColor: neutral
  defaultPressed: true
  label: Bold
---
::

### Variant

Use the `variant` and `active-variant` props to set the variant of the Toggle when not pressed and when pressed. Defaults to `ghost` and `soft`.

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
  - label
  - defaultPressed
props:
  variant: outline
  activeVariant: subtle
  defaultPressed: true
  label: Bold
---
::

### Disabled

Use the `disabled` prop to disable the Toggle.

::component-code
---
ignore:
  - label
props:
  disabled: true
  label: Bold
---
::

Add the `focusable-when-disabled` prop to keep it in the tab order. It then uses `aria-disabled` and still ignores presses, so you can explain why with `aria-describedby`.

::component-code
---
ignore:
  - label
props:
  disabled: true
  focusableWhenDisabled: true
  label: Bold
---
::

## Examples

### Control the pressed state

Use the `v-model` directive or the `model-value` prop to control the pressed state. The `pressed-change` event receives the new state and its `details`. Call `details.cancel()` to keep the current state, `v-model` then keeps its value.

:component-example{name="toggle-pressed-change-example"}

### With a controller

Every Toggle has a controller, exposed through a template ref, to press it from anywhere, such as a keyboard shortcut. `toggle()` and `setPressed()` run `pressed-change` with the `imperative` reason, and return `false` when the change is canceled.

::component-example
---
collapse: true
name: 'toggle-controller-example'
---
::

::tip
You can also pass your own `createToggleController()` to the `controller` prop, to share it.
::

### Partly pressed

Set the `v-model` value to `'mixed'` when the Toggle is only partly true, like Bold over a selection that's partly bold. It reads as `aria-pressed="mixed"`, renders `data-mixed` and keeps its unpressed look. A press makes it `true`.

::component-code
---
ignore:
  - modelValue
  - label
  - class
external:
  - modelValue
props:
  modelValue: 'mixed'
  label: Bold
  class: 'data-mixed:bg-soft'
---
::

::note{to="https://ui-sdk.dev/docs/vue/components/toggle#mixed" target="_blank"}
Learn more about the mixed state in the UI SDK documentation.
::

### With slots

The `#leading`, `#default` and `#trailing` slots receive the `pressed` and `mixed` state of the Toggle, to change its icon or its label without a `v-model`.

::component-example
---
name: 'toggle-slots-example'
---
::

### Style the pressed state

The Toggle renders `data-pressed` when pressed, so you can style it with the `data-pressed` variant.

::component-code
---
ignore:
  - label
  - class
props:
  label: Bold
  class: 'data-pressed:ring data-pressed:ring-primary'
---
::

::note
A Toggle doesn't submit a value with a form. Use a [Checkbox](/docs/components/checkbox) or a [Switch](/docs/components/switch) for a form choice.
::

## Parts

The Toggle is a [Button](/docs/components/button) bound to the [UI SDK Toggle](https://ui-sdk.dev/docs/vue/components/toggle), so it has no parts of its own to arrange. To group toggles, use the [ToggleGroup](/docs/components/toggle-group) or its parts from `@nuxt/ui/toggle`, which also exports `ToggleIcon` and `unstyled`, UI SDK's parts without a class.

A `Toggle` part works inside a `ToggleGroup` or on its own. Give it an `icon` like a Button, or put an icon of your own in a `ToggleIcon` and set `square`. With `mirror`, the icon flips in right-to-left text.

::component-example
---
name: 'toggle-parts-example'
---
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `pressed-change` event receives the new state and its `details`: the `reason` (`press`{lang="ts-type"} or `imperative`{lang="ts-type"}), the DOM `event` and a `cancel()` function. Inside a group, it runs before the group's `value-change`, and canceling it cancels the group's change too.

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `ToggleController`{lang="ts-type"}, with `isPressed()`, `setPressed(pressed)`, `toggle()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
