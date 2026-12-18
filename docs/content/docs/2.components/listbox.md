---
description: A list of options that stays in view, to choose one or several.
category: form
keywords:
  - option list
  - picker
  - selection
links:
  - label: Listbox
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/listbox
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Listbox.vue
---

## Usage

Use the `v-model` directive to control the value of the Listbox or the `default-value` prop to set the initial value when you do not need to control its state.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::note
An empty value is `null`, or an empty array with `multiple`. Name the list with an `aria-label` or the label of a [Field](/docs/components/field) around it.
::

### Items

Use the `items` prop as an array of strings. A string is both the value and the label:

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

You can also pass an array of objects with the following properties:

- `value: string`{lang="ts-type"}
- `label: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](#with-icons-in-items)
- [`mirror?: boolean`{lang="ts-type"}](#with-icons-in-items)
- [`avatar?: AvatarProps`{lang="ts-type"}](#with-avatar-in-items)
- [`chip?: ChipProps`{lang="ts-type"}](#with-chip-in-items)
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemLeadingChip?: ClassNameValue, itemWrapper?: ClassNameValue, itemLabel?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue, itemIndicator?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

::component-code
---
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
externalTypes:
  - ListboxItem[]
props:
  modelValue: 'backlog'
  items:
    - label: 'Backlog'
      value: 'backlog'
      description: 'Identified but not prioritized'
    - label: 'Todo'
      value: 'todo'
      description: 'Ready to be worked on'
    - label: 'In Progress'
      value: 'in_progress'
      description: 'Currently being worked on'
    - label: 'Done'
      value: 'done'
      description: 'Completed'
      disabled: true
  class: 'w-60'
---
::

::caution
The `v-model` directive and the `default-value` prop hold the `value` of the item, not the object.
::

::tip{to="#with-object-values"}
The `value` of an item can be an object. Type the fields you add to an item with `ListboxItem<string, { email: string }>[]`{lang="ts-type"} to read them typed in the item slots.
::

Use an object with `type: 'group'` to group items under a `label`, and `type: 'separator'` to display a separator between them:

::component-code
---
collapse: true
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
externalTypes:
  - ListboxItem[]
props:
  modelValue: 'Apple'
  items:
    - type: 'group'
      label: 'Fruits'
      items:
        - Apple
        - Banana
        - Blueberry
    - type: 'separator'
    - type: 'group'
      label: 'Vegetables'
      items:
        - Aubergine
        - Broccoli
        - Carrot
  class: 'w-48'
---
::

::note
The arrow keys, Home and End move between the items and across the groups, and typing moves to the next item whose label starts with the text. The keyboard skips disabled items.
::

### Multiple

Use the `multiple` prop to allow multiple selections. The value is an array.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - multiple
  - class
external:
  - items
  - modelValue
props:
  modelValue:
    - Backlog
    - Todo
  multiple: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::caution
Ensure to pass an array to the `default-value` prop or the `v-model` directive.
::

| Action | Result |
| ---- | ---- |
| Press an item or <kbd value="space"></kbd> | Toggles the item. |
| <kbd value="shift"></kbd> with a press, an arrow key or <kbd value="space"></kbd> | Selects the range from the last item chosen. |
| <kbd value="mod"></kbd> <kbd value="shift"></kbd> with <kbd value="home"></kbd> or <kbd value="end"></kbd> | Extends the range to the first or the last item. |
| <kbd value="mod"></kbd> <kbd value="A"></kbd> | Selects every enabled item, then clears the selection. |

### Activation

Without `multiple`, the selection follows the focus: the arrow keys, Page Up, Page Down, Home, End and typing select the item they move to. Page Up and Page Down move ten items. Use the `activation` prop set to `manual` to browse without selecting. <kbd value="space"></kbd>, <kbd value="enter"></kbd> or a press then chooses the focused item.

::component-code
---
prettier: true
ignore:
  - items
  - class
external:
  - items
items:
  activation:
    - automatic
    - manual
props:
  activation: manual
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

With `multiple`, the arrow keys move the focus without changing the selection. Set `activation` to `automatic` to make the list work like a native multiple select: a press or an arrow key replaces the selection, and <kbd value="mod"></kbd> adds to it.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - multiple
  - class
external:
  - items
  - modelValue
props:
  modelValue:
    - README.md
  multiple: true
  activation: automatic
  items:
    - README.md
    - package.json
    - tsconfig.json
    - index.ts
  class: 'w-48'
---
::

::note
Taps and screen reader presses toggle an item, since they have no modifier keys.
::

### Deselectable

Use the `deselectable` prop to let a press on the selected item clear the value. Without it, the selection stays as it is.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Todo'
  deselectable: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Orientation

Use the `orientation` prop set to `horizontal` to lay the items in a row and move with the left and right arrow keys, swapped in right-to-left text. Set the `loop` prop to `false` to stop the arrow keys at the ends.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
props:
  modelValue: 'M'
  orientation: horizontal
  loop: false
  items:
    - XS
    - S
    - M
    - L
    - XL
---
::

### Virtual Focus

Use the `virtual-focus` prop to keep the focus on the list while the arrow keys, Home, End and typing move a highlight through the items. The list points at the highlighted item with `aria-activedescendant`, so screen readers still announce it.

::component-code
---
prettier: true
ignore:
  - items
  - class
external:
  - items
props:
  virtualFocus: true
  activation: manual
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Selected Icon

Use the `selected-icon` prop to customize the icon of the selected items. Defaults to `i-lucide-check`.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  selectedIcon: 'i-lucide-flame'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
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

Use the `color` prop to change the ring color when the Listbox is focused.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  color: neutral
  highlight: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Size

Use the `size` prop to change the size of the Listbox.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  size: xl
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Loading

Use the `loading` prop to show a loading message in place of the list.

::component-code
---
prettier: true
ignore:
  - items
  - class
external:
  - items
props:
  loading: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::note
Without items, the Listbox shows an empty message in its place. Use the `#empty` slot to write your own.
::

### Loading Icon

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
prettier: true
ignore:
  - items
  - class
external:
  - items
props:
  loading: true
  loadingIcon: 'i-lucide-loader'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.loading` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.loading` key.
:::
::

### Disabled

Use the `disabled` prop to disable the Listbox. It can't be focused or changed and doesn't submit a value.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  disabled: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

Use the `read-only` prop to keep the Listbox focusable and its value submitted, but stop changes.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  readOnly: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

## Examples

### With icons in items

You can use the `icon` property to display an [Icon](/docs/components/icon) inside the items. Add `mirror` to an icon that points a way, like an arrow, to flip it in right-to-left text.

::component-code
---
collapse: true
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
externalTypes:
  - ListboxItem[]
props:
  modelValue: 'inbox'
  items:
    - label: 'Inbox'
      value: 'inbox'
      icon: 'i-lucide-inbox'
    - label: 'Drafts'
      value: 'drafts'
      icon: 'i-lucide-pencil'
    - label: 'Archive'
      value: 'archive'
      icon: 'i-lucide-archive'
    - label: 'Forward'
      value: 'forward'
      icon: 'i-lucide-arrow-right'
      mirror: true
  class: 'w-48'
---
::

### With avatar in items

You can use the `avatar` property to display an [Avatar](/docs/components/avatar) inside the items.

::component-code
---
collapse: true
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
externalTypes:
  - ListboxItem[]
props:
  modelValue: 'benjamincanac'
  items:
    - label: 'benjamincanac'
      value: 'benjamincanac'
      avatar:
        src: 'https://github.com/benjamincanac.png'
        alt: 'benjamincanac'
    - label: 'romhml'
      value: 'romhml'
      avatar:
        src: 'https://github.com/romhml.png'
        alt: 'romhml'
    - label: 'noook'
      value: 'noook'
      avatar:
        src: 'https://github.com/noook.png'
        alt: 'noook'
  class: 'w-48'
---
::

### With chip in items

You can use the `chip` property to display a [Chip](/docs/components/chip) inside the items.

::component-code
---
collapse: true
ignore:
  - modelValue
  - items
  - class
external:
  - items
  - modelValue
externalTypes:
  - ListboxItem[]
props:
  modelValue: 'bug'
  items:
    - label: 'bug'
      value: 'bug'
      chip:
        color: 'error'
    - label: 'feature'
      value: 'feature'
      chip:
        color: 'success'
    - label: 'enhancement'
      value: 'enhancement'
      chip:
        color: 'info'
  class: 'w-48'
---
::

### With object values

A value can be an object. Use the `item-to-value` prop to return the string that identifies and submits it, and `is-item-equal-to-value` to match an item with a selected value that is another copy of the object.

::component-example
---
collapse: true
name: 'listbox-object-values-example'
---
::

### With highlight events

The list starts scrolled to the selected item without taking the focus, and the keyboard keeps the focused item in view. Use the `@highlight` event to follow the focused item and its index.

::component-example
---
collapse: true
name: 'listbox-highlight-example'
---
::

::note
Set the `keep-in-view` prop to `false` when something else scrolls the list.
::

### With virtualization

Use the `virtualize` prop to render only the rows in view, for large lists. Every item stays in `items`, so the keyboard and typing know them all. Rows are windowed by UI SDK's [`createVirtualizer`](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer), which follows the scroll position and the size of the list.

::component-example
---
name: 'listbox-virtualize-example'
---
::

::warning
Groups are flattened, and in a vertical list rows aren't measured. You can pass an object with an `estimate` function that gives the height of a row in pixels from its index, which defaults to the item height of the `size`, and `overscan` for the number of rows rendered past each edge. With `orientation` set to `horizontal`, each row takes the width of its label, unless `estimate` sets one. The index is the position of the row in the list with groups flattened, not in `items`. The list is laid out again when the number of rows or the `estimate` function changes.
::

### With a controller

Use the `controller` prop with `createListboxController()` to select every item, clear the selection or focus the list from another control.

::component-example
---
name: 'listbox-controller-example'
---
::

### Cancel a change

Use the `@value-change` event to read why the value changes, and `details.cancel()` to keep it as it is. `v-model` only updates when the change wasn't canceled.

::component-example
---
name: 'listbox-value-change-example'
---
::

### In a form

Use the `name` prop to submit the value. With `multiple`, each value submits under the name. A form reset restores the `default-value`, and the `required` prop blocks the submit while nothing is selected.

::component-example
---
collapse: true
name: 'listbox-form-example'
---
::

::note
The list can sit outside its form: set the `form` prop to the form's `id`, as this example does.
::

### As a transfer list

Use two Listboxes side by side to move items between them.

::component-example
---
collapse: true
name: 'listbox-transfer-list-example'
---
::

::note
In this example, the `class` prop sets the height of the list, and of the empty message in its place.
::

### With links

Render each option as a link with the `#render` slot of a `ListboxItem` part of `@nuxt/ui/listbox`. The link takes the classes of the item. A press or Enter follows the link and selects the option, and `activation="manual"` keeps the arrow keys from selecting as they browse.

::component-example
---
name: 'listbox-links-example'
---
::

### With styled states

The parts of the Listbox set attributes you can target from the `ui` prop or your own CSS:

| Slot | Attributes |
| ---- | ---------- |
| `root` | `data-orientation`, `data-disabled`, `data-readonly`, `data-required`, `data-has-icons`, `data-modality` |
| `item` | `data-highlighted`, `data-selected`, `data-disabled`, `data-has-icon` |
| `itemIndicator` | `data-selected` |
| `itemIcon` | `data-mirror` |

::note
`data-selected` marks the selection and `data-highlighted` the focus. They can be on different items when the selection doesn't follow the focus.
::

## Parts

The Listbox renders its items from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/listbox`. Each one comes with the classes of the Listbox theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/listbox) of the same name.

```vue
<script setup lang="ts">
import { Listbox, ListboxItem, ListboxItemWrapper, ListboxItemLabel, ListboxItemTrailing, ListboxItemIndicator } from '@nuxt/ui/listbox'

const items = ['Backlog', 'Todo', 'In Progress', 'Done']
const value = ref('Backlog')
</script>

<template>
  <Listbox v-model:value="value" :items="items" size="lg" aria-label="Status">
    <ListboxItem v-for="item in items" :key="item" :value="item">
      <ListboxItemWrapper>
        <ListboxItemLabel>{{ item }}</ListboxItemLabel>
      </ListboxItemWrapper>

      <ListboxItemTrailing>
        <ListboxItemIndicator>
          <UIcon name="i-lucide-check" />
        </ListboxItemIndicator>
      </ListboxItemTrailing>
    </ListboxItem>
  </Listbox>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Listbox`{lang="ts-type"} | The list, `role="listbox"`. Takes the variants (`size`, `color`, `highlight`), `ui` and `class`, and the options of UI SDK's root. |
| `ListboxGroup`{lang="ts-type"}, `ListboxGroupLabel`{lang="ts-type"}, `ListboxSeparator`{lang="ts-type"} | A group and its label, and a separator. |
| `ListboxItem`{lang="ts-type"}, `ListboxItemIcon`{lang="ts-type"}, `ListboxItemIndicator`{lang="ts-type"} | An item, with its `value` and `label`, its icon and its check. With a `#render` slot an item renders as your element, like a link. |
| `ListboxItemWrapper`{lang="ts-type"}, `ListboxItemLabel`{lang="ts-type"}, `ListboxItemDescription`{lang="ts-type"}, `ListboxItemTrailing`{lang="ts-type"} | A `span` of the theme, for layout. |
| `ListboxItemLeadingAvatar`{lang="ts-type"}, `ListboxItemLeadingChip`{lang="ts-type"} | An [Avatar](/docs/components/avatar) or a [Chip](/docs/components/chip). |
| `ListboxItems`{lang="ts-type"} | Renders the items given to its `items` prop as the parts above. |

Inside a [Field](/docs/components/field), `Listbox` takes its size, its error color and its label from it, as `UListbox` does.

::note
A part sits inside `Listbox`, which holds only items, groups and separators. The empty and loading messages of `UListbox` sit beside the list, so they are not parts: render your own next to it. The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/listbox_role" target="_blank"}
The attributes and `class` land on the list, the `role="listbox"` element.
::

### Slots

:component-slots

### Emits

:component-emits

## Theme

:component-theme

## Changelog

:component-changelog
