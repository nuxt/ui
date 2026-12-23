---
title: Toolbar
description: A set of buttons, toggles, menus and fields with one tab stop.
category: element
keywords:
  - toolbar
  - action bar
  - formatting bar
links:
  - label: Toolbar
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/toolbar
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Toolbar.vue
navigation.badge: New
---

## Usage

Use the Toolbar to group the controls of an editor, a canvas or a table. Tab enters it once, then the arrow keys move between its controls, and the next Tab leaves it.

::component-code
---
prettier: true
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  aria-label: 'Formatting'
  items:
    - icon: 'i-lucide-undo'
      tooltip:
        text: 'Undo'
    - icon: 'i-lucide-redo'
      tooltip:
        text: 'Redo'
    - type: separator
    - type: toggle
      icon: 'i-lucide-bold'
      aria-label: 'Bold'
      defaultPressed: true
    - type: toggle
      icon: 'i-lucide-italic'
      aria-label: 'Italic'
    - type: toggle
      icon: 'i-lucide-underline'
      aria-label: 'Underline'
---
::

::note
Give the Toolbar an `aria-label`, so screen readers can tell it from the other toolbars of the page.
::

### Items

Use the `items` prop as an array of entries. An object is one of:

- a [button](#buttons), with or without `type: 'button'`{lang="ts-type"}, a link when it has `to` or `href`
- [`{ type: 'toggle' }`{lang="ts-type"}](#toggles), a button that stays pressed
- a [menu](#menus), a button with `items`
- [`{ type: 'group' }`{lang="ts-type"}](#groups-and-separators), controls under a `label`
- [`{ type: 'separator' }`{lang="ts-type"}](#groups-and-separators), a line between controls

A button, a toggle and a menu accept the [Button](/docs/components/button) props, plus:

- `tooltip?: TooltipProps`{lang="ts-type"}
- `aria-label?: string`{lang="ts-type"}
- `focusableWhenDisabled?: boolean`{lang="ts-type"}
- `slot?: string`{lang="ts-type"}
- `class?: any`{lang="ts-type"}

An icon-only control without an `aria-label` is named by the `text` of its tooltip.

The `aria-*` and `data-*` attributes of an item, a group or a separator, like `data-testid`, go to the element its `class` goes to.

### Buttons

A button takes an `onClick` and the [Button](/docs/components/button) props. With `to` or `href`, it renders a link that keeps its link behavior: a click with a modifier key still opens a new tab.

::component-code
---
prettier: true
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  aria-label: 'Page'
  items:
    - label: 'Edit'
      icon: 'i-lucide-pencil'
    - label: 'Share'
      icon: 'i-lucide-share'
    - label: 'GitHub'
      icon: 'i-simple-icons-github'
      to: 'https://github.com/nuxt/ui'
      target: '_blank'
---
::

### Toggles

Set `type: 'toggle'` on an item to make it a toggle. Control it with `pressed` and `onPressedChange`, or set its initial state with `defaultPressed`. Moving focus with the arrow keys never presses a toggle.

::component-code
---
prettier: true
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  aria-label: 'Formatting'
  items:
    - type: toggle
      icon: 'i-lucide-bold'
      aria-label: 'Bold'
      defaultPressed: true
    - type: toggle
      icon: 'i-lucide-italic'
      aria-label: 'Italic'
    - type: toggle
      icon: 'i-lucide-strikethrough'
      aria-label: 'Strikethrough'
---
::

::tip{to="#with-a-toggle-group"}
A [Toggle](/docs/components/toggle), a [ToggleGroup](/docs/components/toggle-group) or a [SegmentedControl](/docs/components/segmented-control) in the default slot joins the toolbar too.
::

### Menus

Give an item `items` to make it open a [Menu](/docs/components/menu). They take the same entries as the `items` of the Menu. Use the `menu` property to pass the Menu its props, like `content`. In a horizontal toolbar, Down opens the menu, and choosing an item returns focus to its button.

::component-code
---
prettier: true
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  aria-label: 'Document'
  items:
    - label: 'Insert'
      trailingIcon: 'i-lucide-chevron-down'
      menu:
        content:
          align: 'start'
      items:
        - label: 'Image'
          icon: 'i-lucide-image'
        - label: 'Table'
          icon: 'i-lucide-table'
        - type: separator
        - label: 'Horizontal rule'
          icon: 'i-lucide-minus'
    - label: 'Format'
      trailingIcon: 'i-lucide-chevron-down'
      items:
        - type: checkbox
          value: 'wrap'
          label: 'Wrap lines'
          defaultChecked: true
        - type: checkbox
          value: 'numbers'
          label: 'Line numbers'
---
::

### Groups and separators

Use `{ type: 'group' }` to group controls under a `label`, read by screen readers. A `disabled` group disables every control in it. Use `{ type: 'separator' }` to draw a line between controls.

::component-code
---
prettier: true
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  aria-label: 'Formatting'
  items:
    - type: group
      label: 'History'
      items:
        - icon: 'i-lucide-undo'
          aria-label: 'Undo'
        - icon: 'i-lucide-redo'
          aria-label: 'Redo'
    - type: separator
    - type: group
      label: 'Marks'
      disabled: true
      items:
        - type: toggle
          icon: 'i-lucide-bold'
          aria-label: 'Bold'
        - type: toggle
          icon: 'i-lucide-italic'
          aria-label: 'Italic'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the Toolbar. Defaults to `horizontal`. It also sets the arrow keys that move focus: Left and Right in a horizontal toolbar, Up and Down in a vertical one. In right-to-left text, Left and Right swap.

::component-code
---
prettier: true
items:
  orientation:
    - horizontal
    - vertical
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  orientation: 'vertical'
  aria-label: 'Canvas'
  items:
    - type: toggle
      icon: 'i-lucide-mouse-pointer-2'
      aria-label: 'Select'
      defaultPressed: true
    - type: toggle
      icon: 'i-lucide-pencil'
      aria-label: 'Draw'
    - type: toggle
      icon: 'i-lucide-square'
      aria-label: 'Shape'
    - type: separator
    - icon: 'i-lucide-trash-2'
      aria-label: 'Delete'
---
::

### Loop

Focus wraps from the last control to the first, and back. Set the `loop` prop to `false` to stop at the ends.

::component-code
---
prettier: true
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  loop: false
  aria-label: 'Formatting'
  items:
    - type: toggle
      icon: 'i-lucide-bold'
      aria-label: 'Bold'
    - type: toggle
      icon: 'i-lucide-italic'
      aria-label: 'Italic'
    - type: toggle
      icon: 'i-lucide-underline'
      aria-label: 'Underline'
---
::

### Color

Use the `color` and `active-color` props to set the color of the controls, and of a pressed toggle. Defaults to `neutral` and `primary`.

::component-code
---
prettier: true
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
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  color: neutral
  activeColor: neutral
  aria-label: 'Formatting'
  items:
    - type: toggle
      icon: 'i-lucide-bold'
      aria-label: 'Bold'
      defaultPressed: true
    - type: toggle
      icon: 'i-lucide-italic'
      aria-label: 'Italic'
    - type: toggle
      icon: 'i-lucide-underline'
      aria-label: 'Underline'
---
::

### Variant

Use the `variant` and `active-variant` props to set the variant of the controls, and of a pressed toggle. Defaults to `ghost` and `soft`.

::component-code
---
prettier: true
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
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  variant: ghost
  activeVariant: solid
  aria-label: 'Formatting'
  items:
    - type: toggle
      icon: 'i-lucide-bold'
      aria-label: 'Bold'
      defaultPressed: true
    - type: toggle
      icon: 'i-lucide-italic'
      aria-label: 'Italic'
    - type: toggle
      icon: 'i-lucide-underline'
      aria-label: 'Underline'
---
::

### Size

Use the `size` prop to set the size of the controls.

::component-code
---
prettier: true
items:
  size:
    - xs
    - sm
    - md
    - lg
    - xl
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  size: xl
  aria-label: 'Formatting'
  items:
    - type: toggle
      icon: 'i-lucide-bold'
      aria-label: 'Bold'
      defaultPressed: true
    - type: toggle
      icon: 'i-lucide-italic'
      aria-label: 'Italic'
    - type: toggle
      icon: 'i-lucide-underline'
      aria-label: 'Underline'
---
::

### Disabled

Use the `disabled` prop to disable the Toolbar. An item and a group take their own `disabled` too. A disabled control stays reachable with the arrow keys and reports `aria-disabled`, but ignores presses, so its tooltip can say why. Set `focusableWhenDisabled: false` on an item to skip it.

::component-code
---
prettier: true
ignore:
  - items
  - aria-label
external:
  - items
externalTypes:
  - ToolbarItem[]
props:
  disabled: true
  aria-label: 'Formatting'
  items:
    - icon: 'i-lucide-undo'
      aria-label: 'Undo'
    - type: separator
    - type: toggle
      icon: 'i-lucide-bold'
      aria-label: 'Bold'
    - type: toggle
      icon: 'i-lucide-italic'
      aria-label: 'Italic'
---
::

## Examples

### With a toggle group

Put a [ToggleGroup](/docs/components/toggle-group) or a [Toggle](/docs/components/toggle) in the default slot. It joins the toolbar: the group is no tab stop of its own, and the arrow keys move into it and out of it. A [SegmentedControl](/docs/components/segmented-control#within-a-toolbar) joins it the same way, and :kbd{value="enter"} or :kbd{value="space"} checks its focused item.

:component-example{name="toolbar-toggle-group-example"}

### With a select

Render a select trigger through a `ToolbarButton` of the [parts](#parts), with its `#render` slot. It keeps its select behavior and joins the focus order of the toolbar.

::component-example
---
collapse: true
name: 'toolbar-select-example'
---
::

### With fields

Render a field through a `ToolbarInput`, like the control of a [NumberInput](/docs/components/number-input) or an [Input](/docs/components/input). A field keeps Home, End and the arrow keys while they move its caret. At the matching end, an arrow moves to the next control. A number input keeps Up and Down to step its value.

::component-example
---
collapse: true
name: 'toolbar-fields-example'
---
::

### With a controller

Every Toolbar has a controller, exposed through a template ref. Its `focus()` moves focus to the control focused last, like a shortcut that jumps to the toolbar of an editor.

:component-example{name="toolbar-controller-example"}

::tip
You can also pass your own `createToolbarController()` to the `controller` prop, to share it.
::

### With custom slot

Use the `slot` property to render a control yourself. What the slot renders becomes a toolbar button and joins the arrow keys, so render a single element, like a [Button](/docs/components/button). The slot gets the `item`, its `index`, whether it is `disabled` and the `orientation` of the toolbar, plus `pressed` and `mixed` on a toggle.

::component-example
---
collapse: true
name: 'toolbar-custom-slot-example'
---
::

::tip{to="#slots"}
You can also use the `#item` slot to render every control.
::

## Parts

The Toolbar renders its controls from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/toolbar`. Each one comes with the classes of the Toolbar theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/toolbar) of the same name.

::component-example
---
collapse: true
name: 'toolbar-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Toolbar`{lang="ts-type"} | A `div` with the `toolbar` role. Takes `orientation`, `loop`, `disabled`, `ui`, `class` and `as`. Give it the accessible name. |
| `ToolbarButton`{lang="ts-type"}, `ToolbarLink`{lang="ts-type"} | A [Button](/docs/components/button), neutral and ghost, with its props. With a `#render` slot it binds to what you render, like a `MenuTrigger` or a `SelectTrigger`. |
| `ToolbarInput`{lang="ts-type"} | A field without a class. Render a field through it with its `#render` slot. |
| `ToolbarGroup`{lang="ts-type"} | A `div` with the `group` role. Give it an `aria-label`. |
| `ToolbarSeparator`{lang="ts-type"} | A line between controls. |

A [Toggle](/docs/components/toggle), a [ToggleGroup](/docs/components/toggle-group) and a [SegmentedControl](/docs/components/segmented-control) join a `Toolbar` on their own.

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `ToolbarController`{lang="ts-type"}, with `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
