---
description: A set of resizable panels separated by draggable handles.
category: layout
keywords:
  - splitter
  - split view
  - panels
links:
  - label: Resizable
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/resizable
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Resizable.vue
---

## Usage

Use the Resizable component to display a list of resizable panels separated by draggable handles.

::component-example
---
collapse: true
name: 'resizable-example'
---
::

::note
The Resizable fills the size of its container, so make sure a parent element defines a height.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `id?: string`{lang="ts-type"}
- `defaultSize?: number | string`{lang="ts-type"}
- `minSize?: number | string`{lang="ts-type"}
- `maxSize?: number | string`{lang="ts-type"}
- `collapsible?: boolean`{lang="ts-type"}
- `collapsedSize?: number | string`{lang="ts-type"}
- `handle?: { disabled?: boolean, 'aria-label'?: string }`{lang="ts-type"}
- `slot?: string`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { panel?: ClassNameValue, handle?: ClassNameValue }`{lang="ts-type"}

Use the `slot` key to fill the content of a panel and the `class` key to style it. Items without a `slot` key fall back to a `panel-{index}` slot. A handle sits after every panel but the last, and the `handle` key of a panel sets the one after it.

Sizes are percentages as numbers, or strings with `%`, `px` or `rem` like `'240px'`. Panels without a `defaultSize` share what's left evenly. The server renders each panel's `defaultSize`.

::component-code
---
collapse: true
class: 'h-96'
prettier: true
ignore:
  - items
external:
  - items
externalTypes:
  - ResizableItem[]
props:
  items:
    - slot: 'sidebar'
      minSize: 15
      maxSize: 40
      defaultSize: 25
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
    - slot: 'main'
      defaultSize: 75
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
slots:
  sidebar: Sidebar
  main: Main
---

#sidebar
Sidebar

#main
Main
::

::tip
Name each handle with `handle: { 'aria-label': 'Resize sidebar' }`. Without it, every handle is named "Resize", and a screen reader or an [agent](https://ui-sdk.dev/docs/vue/agents) can't tell them apart.
::

### Orientation

Use the `orientation` prop to change the direction of the panels. Defaults to `horizontal`. A vertical group's handles move with ArrowUp and ArrowDown.

::component-code
---
collapse: true
class: 'h-96'
prettier: true
ignore:
  - items
external:
  - items
externalTypes:
  - ResizableItem[]
props:
  orientation: 'vertical'
  items:
    - slot: 'first'
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
    - slot: 'second'
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
slots:
  first: First
  second: Second
---

#first
First

#second
Second
::

### Default Layout

Use the `default-layout` prop to set every panel's size at once, in percent and in order. Prefer `defaultSize` on the items when rendering on the server, since the server renders those.

::component-code
---
collapse: true
class: 'h-96'
prettier: true
ignore:
  - items
external:
  - items
externalTypes:
  - ResizableItem[]
props:
  defaultLayout: [25, 35, 40]
  items:
    - slot: 'mail'
      minSize: 15
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
    - slot: 'inbox'
      minSize: 15
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
    - slot: 'message'
      minSize: 15
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
slots:
  mail: Mail
  inbox: Inbox
  message: Message
---

#mail
Mail

#inbox
Inbox

#message
Message
::

A double click on a handle puts it back where the layout started, unless a panel beside it is `collapsible`, which it collapses instead.

### Step

Use the `step` prop to set how far an arrow key moves a handle, `1` percent by default, and the `large-step` prop for Shift with an arrow key, `10` by default. Home and End move a handle as far as the panels allow.

::component-code
---
collapse: true
class: 'h-96'
prettier: true
ignore:
  - items
external:
  - items
externalTypes:
  - ResizableItem[]
props:
  step: 5
  largeStep: 25
  items:
    - slot: 'original'
      minSize: 20
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
    - slot: 'changes'
      minSize: 20
      class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'
slots:
  original: Original
  changes: Changes
---

#original
Original

#changes
Changes
::

### Disabled

Use the `disabled` prop to fix every handle in place, and `handle: { disabled: true }` on an item to fix the handle after it. A disabled handle leaves the tab order, and the panels keep their sizes.

::component-example
---
collapse: true
name: 'resizable-disabled-example'
---
::

## Examples

### With collapsible panel

Set `collapsible: true` on an item to let it collapse below its `minSize`, and use `collapsedSize` to keep part of the panel visible when collapsed. A panel collapses when dragged past the midpoint to its collapsed size, with Enter or a double click on its handle, or from its slot: it receives `collapsed`, `collapse()`, `expand()` and `resize(size)`.

::component-example
---
collapse: true
name: 'resizable-collapsible-example'
---
::

::note
A collapsed panel gets a `data-collapsed` attribute. At a size of `0`, its content leaves the tab order and the accessibility tree.
::

### With nested groups

Nest a Resizable inside a panel to build two-dimensional, IDE-style layouts.

::component-example
---
collapse: true
name: 'resizable-nested-example'
---
::

### With custom handle

The handle is invisible at rest and shows a line while the pointer is over it or drags it. Use the `ui` prop to restyle it, for example as a visible divider for flush layouts, and the `resize-handle` slot to render content inside it like a grip. The slot gets whether the handle is `dragging`, `hovering` or `disabled`. A handle has a `data-hovering` attribute while the pointer is over it and `data-dragging` while it is dragged.

::component-example
---
collapse: true
name: 'resizable-custom-handle-example'
---
::

::tip
A handle can stay a thin line: its hit area is at least 10 pixels across, centered on it, and 24 for touch. While it is hovered or dragged, its cursor shows over the whole page.
::

### Control the layout

Use the `default-layout` prop or the `v-model:layout` directive to control the layout, one percentage per panel. The `layout-change` event receives the new layout and its `details` on every frame of a drag. Call `details.cancel()` to keep the layout. The `layout-commit` event runs once the interaction ends, which is where to save it. Escape during a drag puts the panels back and commits nothing.

::component-example
---
collapse: true
name: 'resizable-layout-change-example'
---
::

::note
`v-model` also binds the layout, like `v-model:layout`.
::

### With a controller

Every Resizable has a controller, exposed through a template ref, to resize it from anywhere. `getLayout()`, `setLayout(layout)`, `collapse(panel)`, `expand(panel)`, `resize(panel, size)` and `isCollapsed(panel)` take a panel's `id` or its index. Changes they make run `layout-change` with the `imperative` reason.

::component-example
---
collapse: true
name: 'resizable-expose-example'
---
::

::tip
You can also pass your own `createResizableController()` to the `controller` prop, to share it.
::

### With persistence

Provide an `auto-save-id` to save the layout in `localStorage` when an interaction ends, and restore it when the group mounts. Give each item an `id` so the saved layout survives changes elsewhere on the page.

```vue
<template>
  <UResizable
    auto-save-id="editor"
    :items="[
      { id: 'sidebar', slot: 'sidebar', defaultSize: 25 },
      { id: 'main', slot: 'main' }
    ]"
  >
    <!-- ... -->
  </UResizable>
</template>
```

Use the `storage` prop to save it elsewhere, with anything that has `getItem` and `setItem` like `sessionStorage`.

The server can't read `localStorage`, so it renders each `defaultSize` and the saved layout arrives on hydration. To render the saved layout on the first paint, save it in a cookie and read it back as each panel's `defaultSize`. The layout is saved under `resizableStorageKey(autoSaveId)`, by panel ids:

```vue
<script setup lang="ts">
import type { ResizableStorage } from '@nuxt/ui'
import { resizableStorageKey } from '@nuxt/ui/resizable'

const saved = useCookie<Record<string, number[]>>(resizableStorageKey('editor'), { default: () => ({}) })
const [sidebar = 25, main = 75] = saved.value['sidebar,main'] ?? []

const storage: ResizableStorage = {
  getItem: () => JSON.stringify(saved.value),
  setItem: (_key, value) => {
    saved.value = JSON.parse(value)
  }
}
</script>

<template>
  <UResizable
    auto-save-id="editor"
    :storage="storage"
    :items="[
      { id: 'sidebar', slot: 'sidebar', defaultSize: sidebar },
      { id: 'main', slot: 'main', defaultSize: main }
    ]"
  >
    <!-- ... -->
  </UResizable>
</template>
```

## Parts

The Resizable renders its panels and handles from its `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/resizable`. Each one comes with the classes of the Resizable theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/resizable) of the same name.

::component-example
---
collapse: true
name: 'resizable-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Resizable`{lang="ts-type"} | A `div`, the flex row or column of the group. Takes `orientation`, `ui`, `class` and `as`. Its default slot gets `{ state }`, with the `layout`. |
| `ResizablePanel`{lang="ts-type"} | A `div` with its size as a flex basis. Takes `as`. Its default slot gets `{ state }`, with its `size` and whether it's `collapsed`. |
| `ResizableHandle`{lang="ts-type"} | A focusable `separator` between two panels. Name it with `aria-label`. Its default slot gets `{ state }`, with `dragging` and `hovering`. |

::note
The module also exports `unstyled`, the same parts without a class, and `resizableStorageKey()`.
::

::caution
Reading `size` or `layout` in a slot renders that part on every frame of a drag. The assembled Resizable doesn't pass them to its slots for that reason. Each panel sets its size as `--resizable-panel-size`, like `30%`, to follow it in CSS instead.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `layout-change` and `layout-commit` events receive the layout and its `details`: the `reason`, the DOM `event`, and a `cancel()` function on `layout-change`.

| Reason | When |
| ---- | ---- |
| `drag`{lang="ts-type"} | A handle was dragged. |
| `step-key`{lang="ts-type"} | An arrow key, Home or End moved a handle. |
| `collapse`{lang="ts-type"} | Enter or a double click on a handle collapsed or restored the panel beside it. |
| `handle-reset`{lang="ts-type"} | A double click on a handle with no collapsible panel beside it put it back where the layout started. |
| `resize`{lang="ts-type"} | The group changed size, so panels with sizes in pixels or rem moved to stay within their bounds. |
| `imperative`{lang="ts-type"} | The controller, a panel slot's methods, or the layout set from outside. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `ResizableController`{lang="ts-type"}, with `getLayout()`, `setLayout(layout)`, `collapse(panel)`, `expand(panel)`, `resize(panel, size)` and `isCollapsed(panel)` |

## Theme

:component-theme

## Changelog

:component-changelog
