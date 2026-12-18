---
title: Combobox
description: An input to search a list of options and choose one or several values.
category: form
keywords:
  - combobox
  - typeahead
  - autosuggest
  - tags
links:
  - label: Combobox
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/combobox
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Combobox.vue
---

## Usage

Use the `v-model` directive to control the value of the Combobox or the `default-value` prop to set the initial value when you do not need to control its state.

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
  modelValue: 'Backlog'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

The value is an option of the list. The text in the input is only a query: choosing an item writes its label in the input, and closing the list without choosing restores the label of the value. Nothing selected is `null`. To keep any text the user types, with the list as suggestions, use an [Autocomplete](/docs/components/autocomplete).

::tip
Use this over an [`Input`](/docs/components/input) to take advantage of UI SDK's [`Combobox`](https://ui-sdk.dev/docs/vue/components/combobox) component, which filters the list, moves the highlight with the keyboard and submits the value with a form.
::

::note
This component is similar to the [`Select`](/docs/components/select) but it's using an input instead of a button. Use the [`input-in-content`](#input-in-content) prop to render a button with the input inside the list.
::

::caution
Name the input: wrap the Combobox in a [Field](/docs/components/field) with a `label`, or pass an `aria-label`.
::

### Items

Use the `items` prop as an array of strings:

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
  modelValue: 'Backlog'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

You can also pass an array of objects with the following properties:

- `value: string`{lang="ts-type"}
- `label: string`{lang="ts-type"}
- [`keywords?: string[]`{lang="ts-type"}](#with-keywords)
- `description?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](#with-icon-in-items)
- [`mirror?: boolean`{lang="ts-type"}](#with-icon-in-items)
- [`avatar?: AvatarProps`{lang="ts-type"}](#with-avatar-in-items)
- [`chip?: ChipProps`{lang="ts-type"}](#with-chip-in-items)
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemLeadingChip?: ClassNameValue, itemWrapper?: ClassNameValue, itemText?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue, itemIndicator?: ClassNameValue, chip?: ClassNameValue, chipText?: ClassNameValue, chipRemove?: ClassNameValue, chipRemoveIcon?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

::component-code
---
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
externalTypes:
  - ComboboxItem[]
props:
  modelValue: 'backlog'
  items:
    - label: 'Backlog'
      value: 'backlog'
    - label: 'Todo'
      value: 'todo'
    - label: 'In Progress'
      value: 'in_progress'
      description: 'Currently being worked on'
    - label: 'Done'
      value: 'done'
      disabled: true
---
::

::caution
The value is always the `value` of the item, not the object. The `label` is what the input shows and what typing matches.
::

Use an object with `type: 'group'` to group items under a `label`, and `type: 'separator'` to display a separator. A group whose items don't match hides with its label, and so do the separators around it.

::component-code
---
collapse: true
ignore:
  - modelValue
  - items
external:
  - items
  - modelValue
externalTypes:
  - ComboboxItem[]
props:
  modelValue: 'Apple'
  items:
    - type: 'group'
      label: 'Fruits'
      items:
        - Apple
        - Banana
        - Blueberry
        - Grapes
        - Pineapple
    - type: 'separator'
    - type: 'group'
      label: 'Vegetables'
      items:
        - Aubergine
        - Broccoli
        - Carrot
        - Courgette
        - Leek
---
::

::tip
Type the custom fields of your items with `ComboboxItem<string, { email: string }>[]`{lang="ts-type"}. They reach the item slots typed.
::

### Multiple

Use the `multiple` prop to allow multiple selections. The selected items are displayed as chips, the list stays open as items toggle and the input empties after each choice.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - multiple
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
---
::

::caution
Ensure to pass an array to the `default-value` prop or the `v-model` directive.
::

::note
Backspace in the empty input removes the last chip, and the left and right arrows move between the chips.
::

Use the `keep-query` prop to keep the text in the input after a choice, to choose several matches without typing again.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - multiple
  - placeholder
external:
  - items
  - modelValue
props:
  modelValue:
    - Todo
  multiple: true
  keepQuery: true
  placeholder: 'Type "do"'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Max Selected

With `multiple`, use the `max-selected` prop to limit the selection. Once the limit is reached, the other items are disabled. The item slots receive `maxReached`, next to `highlighted`, `selected` and `disabled`.

::component-example
---
name: 'combobox-max-selected-example'
---
::

### Chips Overflow

With `multiple`, use the `chips-overflow` prop to keep the chips on one line. The chips that don't fit are hidden and counted.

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
    - In Progress
    - Done
  multiple: true
  chipsOverflow: true
  class: 'w-64'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

Use the `#chips-overflow` slot to render the count yourself. It receives the `count` and the `labels` of the hidden chips. The slots of the box receive the `labels` of the selection, to write a summary of it.

::component-example
---
name: 'combobox-chips-overflow-example'
---
::

### Select All

With `multiple`, use the `select-all` prop to display an option that selects or clears every matching item. It shows a mixed state while only some are selected.

You can pass an object with `label` and `class`. The `#select-all` slot replaces the content of the option, its label and its indicator, and gets the `state` of UI SDK's `ComboboxSelectAll`: `checked`, `indeterminate`, `highlighted` and `disabled`. An option for each group takes the [parts](#parts), as on the [Select](/docs/components/select#with-select-all-in-groups).

::component-example
---
collapse: true
name: 'combobox-select-all-example'
---
::

::tip
Type to narrow the list, then choose the option: only the matching items are selected.
::

::note
A [virtualized](#with-virtualization) list renders no select all option.
::

### Remove Icon

With `multiple`, use the `remove-icon` prop to customize the [Icon](/docs/components/icon) that removes a chip. Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - multiple
external:
  - items
  - modelValue
props:
  modelValue:
    - Backlog
    - Todo
  multiple: true
  removeIcon: 'i-lucide-trash'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.close` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.close` key.
:::
::

### Placeholder

Use the `placeholder` prop to set a placeholder text.

::component-code
---
prettier: true
ignore:
  - items
external:
  - items
props:
  placeholder: 'Select status'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Filter

Use the `filter` prop to change how typing narrows the list. It defaults to `contains`, which ignores case and accents. Use `startsWith`, a function of the item and the text, or `false` to keep every item when a [server filters the list](#with-server-search).

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
items:
  filter:
    - contains
    - startsWith
props:
  filter: 'startsWith'
  placeholder: 'Type "d"'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::note
Use `keywords` on an item for text that should match without being part of its label. See [With keywords](#with-keywords).
::

### Auto Highlight

Use the `auto-highlight` prop to highlight the first match while typing, so Enter chooses it. With `always`, opening the list also highlights the selected item, or the first. With `selected`, only the selected item is highlighted when the list opens.

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
items:
  autoHighlight:
    - true
    - always
    - selected
props:
  autoHighlight: true
  placeholder: 'Type "do" and press Enter'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Allow Custom Value

Use the `allow-custom-value` prop when the suggestions are optional. Text that matches no item becomes the value when Enter is pressed with nothing highlighted, or when the list closes. No item is created.

::component-example
---
name: 'combobox-custom-value-example'
---
::

### Create

Use the `create` prop to display an option that creates an item from the text, while it matches no label exactly. Listen to `@create` to save it: creating doesn't change the value by itself, so add the item and select it.

::component-example
---
collapse: true
name: 'combobox-create-example'
---
::

Return a Promise from the `@create` handler to mark the option as pending until it settles. The `#create` slot receives the `query`, `pending` and the `error` of a rejected Promise.

Pass an object to wait for a number of characters with `minLength`, or to move the option with `position`. A [virtualized](#with-virtualization) list renders it at the bottom.

```vue
<template>
  <UCombobox :create="{ minLength: 2, position: 'top' }" @create="onCreate" />
</template>
```

::note
Without `multiple`, the option only shows once the user has typed.
::

### Input In Content

Use the `input-in-content` prop to render a button that shows the value, with the input inside the list. The input starts empty each time the list opens and the focus returns to the button when it closes.

::component-example
---
name: 'combobox-input-in-content-example'
---
::

Pass an object to set the `placeholder`, the `icon` and the `label` of the input. Its other attributes, like `data-testid` or `enterkeyhint`, go to the input. With `multiple`, the button shows the labels of the values instead of chips. Use the `max-labels` prop to count the labels past a number, and the `get-more-label` prop to write that count, as on the [Select](/docs/components/select#multiple).

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - multiple
  - inputInContent
  - class
external:
  - items
  - modelValue
props:
  modelValue:
    - Backlog
    - Todo
    - Done
  multiple: true
  inputInContent: true
  maxLabels: 1
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::tip
This is a [`Select`](/docs/components/select) with its `input` prop, with what only a Combobox has: `create`, `allow-custom-value`, `select-all` and `max-selected`.
::

### Value Icon

Use the `value-icon` prop to display the icon of the selected item before the input. It renders UI SDK's `ComboboxValueIcon`, a copy of the item's icon, as on the [Select](/docs/components/select#value-icon).

::component-code
---
ignore:
  - modelValue
  - items
  - valueIcon
external:
  - items
  - modelValue
externalTypes:
  - ComboboxItem[]
props:
  modelValue: 'todo'
  valueIcon: true
  items:
    - label: 'Backlog'
      value: 'backlog'
      icon: 'i-lucide-circle-help'
    - label: 'Todo'
      value: 'todo'
      icon: 'i-lucide-circle-plus'
    - label: 'Done'
      value: 'done'
      icon: 'i-lucide-circle-check'
---
::

### Content

Use the `content` prop to control how the Combobox content is rendered, like its `align` or `side` for example. The content is anchored to the box of the input.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
items:
  content.align:
    - start
    - center
    - end
  content.side:
    - right
    - left
    - top
    - bottom
props:
  modelValue: 'Backlog'
  content:
    align: center
    side: bottom
    sideOffset: 8
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::note
The content renders in place, next to the input, in the browser's top layer. Use the `container` prop to render it in another element, like one inside a shadow root.
::

Use `content.keepMounted` to keep the list in the page while it is closed, and `content.anchor` to position it against another element.

### Arrow

Use the `arrow` prop to display an arrow on the Combobox.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - arrow
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  arrow: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Modal

The page stays usable while the list is open. Use `modal="pointer"` to make an outside press only close the list, or the `modal` prop to also lock the scroll and make the rest of the page inert.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
items:
  modal:
    - true
    - false
    - pointer
props:
  modelValue: 'Backlog'
  modal: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Presentation

Use the `presentation` prop to present the list as a sheet that slides up from the bottom of the screen, with the input in its header. Use `auto` to do that on small touch screens only.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
items:
  presentation:
    - popover
    - sheet
    - auto
props:
  modelValue: 'Backlog'
  presentation: 'sheet'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::note
A sheet is modal, can be swiped down to close, and a tap that opens it leaves the keyboard closed until the input is tapped.
::

### Color

Use the `color` prop to change the ring color when the Combobox is focused.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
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
---
::

::note
The `highlight` prop is used here to show the focus state. It's used internally when a validation error occurs.
::

### Variant

Use the `variant` prop to change the variant of the Combobox.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  color: neutral
  variant: subtle
  highlight: false
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Size

Use the `size` prop to change the size of the Combobox.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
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
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the Combobox.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  icon: 'i-lucide-search'
  size: md
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Trailing Icon

Use the `trailing-icon` prop to customize the trailing [Icon](/docs/components/icon). Defaults to `i-lucide-chevron-down`.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  trailingIcon: 'i-lucide-arrow-down'
  size: md
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.chevronDown` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.chevronDown` key.
:::
::

### Selected Icon

Use the `selected-icon` prop to customize the icon when an item is selected. Defaults to `i-lucide-check`.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  selectedIcon: 'i-lucide-flame'
  size: md
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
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

### Clear

Use the `clear` prop to display a clear button in place of the trigger while there is a value or a text to clear. It empties both and keeps the focus in the input. You can pass any property from the [Button](/docs/components/button) component to customize it.

Pass an object to change its `icon`, its `label`, or to keep it in the page with `keepMounted`.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
items:
  clear:
    - true
    - false
props:
  modelValue: 'Backlog'
  clear: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Clear Icon

Use the `clear-icon` prop to customize the clear button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
items:
  clear:
    - true
    - false
props:
  modelValue: 'Backlog'
  clear: true
  clearIcon: 'i-lucide-trash'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.close` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.close` key.
:::
::

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the Combobox.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - avatar.loading
external:
  - items
  - modelValue
props:
  modelValue: 'Nuxt'
  avatar:
    src: 'https://github.com/nuxt.png'
    loading: lazy
  items:
    - Nuxt
    - NuxtHub
    - NuxtLabs
    - Nuxt Modules
    - Nuxt Community
---
::

### Loading

Use the `loading` prop to show a loading icon on the Combobox.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  loading: true
  trailing: false
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Loading Icon

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  loading: true
  loadingIcon: 'i-lucide-loader'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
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

Use the `disabled` prop to disable the Combobox.

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
external:
  - items
props:
  disabled: true
  placeholder: 'Select status'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
---
::

### Read Only

Use the `read-only` prop to keep the Combobox focusable and its value submitted, while refusing changes. It doesn't open.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - readOnly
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
---
::

## Examples

### With icon in items

You can use the `icon` property to display an [Icon](/docs/components/icon) inside the items. The icon stays out of the name of the item, of the search and of the match marks. Add `mirror` to an icon that points a way, like an arrow, to flip it in right-to-left text.

::component-example
---
collapse: true
name: 'combobox-items-icon-example'
---
::

::tip
This example uses the [`value-icon`](#value-icon) prop to display the icon of the selected item. You can also use the `#leading` slot, which receives the selected `item`.
::

### With avatar in items

You can use the `avatar` property to display an [Avatar](/docs/components/avatar) inside the items.

::component-example
---
collapse: true
name: 'combobox-items-avatar-example'
---
::

::note
In this example, the `#leading` slot uses its `item` prop to display the avatar of the selected item.
::

### With chip in items

You can use the `chip` property to display a [Chip](/docs/components/chip) inside the items.

::component-example
---
collapse: true
name: 'combobox-items-chip-example'
---
::

::note
In this example, the `#leading` slot uses its `item` prop to display the chip of the selected item.
::

### With keywords

Use the `keywords` property of an item for text that should match without being part of its label, like an email or a username.

::component-example
---
collapse: true
name: 'combobox-keywords-example'
---
::

### With a ranking filter

When the `filter` function returns a number instead of a boolean, the items are sorted by it, best first.

::component-example
---
collapse: true
name: 'combobox-rank-example'
---
::

### With highlighted matches

The `#item-label` slot receives the label in `segments`, each marked when the input matched it.

::component-example
---
collapse: true
name: 'combobox-highlight-example'
---
::

::tip
Without the slot, the matches are wrapped in a `<mark>` you can style from the `ui` prop, like `:ui="{ itemText: '[&_mark]:text-accent-default' }"`.
::

### With recent items

Use the `empty-items` prop to show other items while the input is empty, like recent choices or suggestions. Groups work here too.

::component-example
---
collapse: true
name: 'combobox-empty-items-example'
---
::

### With object values

A value can be an object. Use `item-to-value` for the string it is identified by and submits as, `item-to-label` for its text when its item isn't in `items`, and `is-item-equal-to-value` when two different objects can stand for the same option.

```vue
<script setup lang="ts">
const people = [
  { label: 'Ada Lovelace', value: { id: 1 } },
  { label: 'Grace Hopper', value: { id: 2 } }
]

const value = ref<{ id: number } | null>({ id: 2 })
</script>

<template>
  <UCombobox
    v-model="value"
    name="reviewer"
    :items="people"
    :item-to-value="person => String(person.id)"
    :is-item-equal-to-value="(person, value) => person.id === value.id"
  />
</template>
```

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'combobox-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Combobox by pressing :kbd{value="O"}.
::

### Control the query

Use the `v-model:query` directive to control the text of the input, or the `default-query` prop to set it at first.

::component-example
---
name: 'combobox-query-example'
---
::

### With change events

The value, the query and the open state each have a change event that runs before the `v-model` updates: `@value-change`, `@query-change` and `@open-change`. They receive the new state and `details`, with the `reason` of the change and `cancel()` to refuse it.

::component-example
---
collapse: true
name: 'combobox-events-example'
---
::

::note
The reasons are listed in UI SDK's [Combobox](https://ui-sdk.dev/docs/vue/components/combobox#reasons) documentation: `item-press`, `input-change`, `clear-press`, `remove-press`, `escape-key`, `outside-press`, `focus-out` and more. Focus leaving the input closes the list with `focus-out`: cancel that close in `@open-change` to keep it open.
::

Use the `dismissible` prop to refuse Escape, an outside press and a swipe, and `@dismiss-attempt` to hear about them. `@open-change-complete` runs once the list has finished opening or closing, after its transition.

### With a controller

Use the `createComboboxController` composable and the `controller` prop to open, close, read and set the Combobox from anywhere. `open()` resolves once the list closes, with the reason.

::component-example
---
collapse: true
name: 'combobox-controller-example'
---
::

### With a form

With a `name`, the Combobox submits its value with the form, not the text of the input: one entry, or one per value with `multiple`. `required` blocks an empty submission, a form reset restores the default value, and `form` joins a form from elsewhere in the page.

::component-example
---
collapse: true
name: 'combobox-form-example'
---
::

::tip
Inside a [Form](/docs/components/form) and a [Field](/docs/components/field), the Combobox is validated like any other input.
::

### With floating label

You can use the default slot with the `ui.input` slot to create a floating label.

::component-example
---
name: 'combobox-floating-label-example'
---
::

### With fetched items

You can fetch items from an API and use them in the Combobox.

::component-example
---
collapse: true
name: 'combobox-fetch-example'
---
::

### With server search

Set `:filter="false"` when a server filters the list, pass the query of `@query-change` to your request and its `status` to the Combobox. The `#status` slot renders a live region under the list for loading, errors and result counts, and the `#empty` slot receives `loading`.

::component-example
---
collapse: true
name: 'combobox-filter-example'
---
::

::note
This example uses the auto-imported [`useAsyncOptions`](https://ui-sdk.dev/docs/vue/utilities/async-options) composable, which waits for typing to pause and cancels a request that a newer search replaces. Without the `#status` slot, the number of results is announced to screen readers once typing pauses. Use the `announcement` prop to change the words.
::

### With load more

The `@load-more` event runs when the highlight or scrolling reaches the last item, once for each set of items.

::component-example
---
collapse: true
name: 'combobox-load-more-example'
---
::

::note
This example uses `useAsyncOptions`, which passes the `page` to load and appends it. Data is only loaded when the list opens.
::

### With virtualization

Use the `virtualize` prop to render only the rows in view, for large lists, as a boolean or an object with options like `{ estimate: () => 32, overscan: 4 }`. Typing still filters every item, and the keyboard moves through all of them. Rows are windowed by UI SDK's [`createVirtualizer`](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer), which follows the scroll position and the size of the list.

::warning
Rows aren't measured and groups are flattened into a single list. Each row takes the height `estimate` gives from its index, the item height of the `size` by default. The index is the position of the row in the list shown, filtered and with groups flattened, not in `items`. The list is laid out again when the number of rows or the `estimate` function changes.
::

::component-example
---
prettier: true
name: 'combobox-virtualize-example'
---
::

### With full content width

You can expand the content to the full width of its items by adding the `min-w-fit` class on the `ui.content` slot.

::component-example
---
name: 'combobox-content-width-example'
collapse: true
---
::

::tip
You can also change the content width globally in your `app.config.ts`:

```
export default defineAppConfig({
  ui: {
    combobox: {
      slots: {
        content: 'min-w-fit'
      }
    }
  }
})
```
::

### As a country picker

You can use the Combobox as a country picker with lazy loading. Countries are only fetched when the list is first opened.

::component-example
---
collapse: true
name: 'combobox-countries-example'
---
::

::note
This example uses the auto-imported [`useAsyncOptions`](https://ui-sdk.dev/docs/vue/utilities/async-options) composable to only load countries when the list is first opened.
::

## Parts

The Combobox renders its input and its list from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/combobox`. Each one comes with the classes of the Combobox theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/combobox) of the same name.

```vue
<script setup lang="ts">
import { Combobox, ComboboxInput, ComboboxTrigger, ComboboxTrailingIcon, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem, ComboboxItemWrapper, ComboboxItemText, ComboboxItemIndicator } from '@nuxt/ui/combobox'

const items = ['Backlog', 'Todo', 'In Progress', 'Done']
const value = ref('Backlog')
</script>

<template>
  <UField label="Status">
    <Combobox v-model:value="value" :items="items" trailing>
      <ComboboxInput />

      <ComboboxTrigger>
        <ComboboxTrailingIcon name="i-lucide-chevron-down" />
      </ComboboxTrigger>

      <ComboboxContent>
        <ComboboxEmpty>No status found</ComboboxEmpty>

        <ComboboxList>
          <ComboboxItem v-for="item in items" :key="item" :value="item" :label="item">
            <ComboboxItemWrapper>
              <ComboboxItemText />
            </ComboboxItemWrapper>

            <ComboboxItemIndicator />
          </ComboboxItem>
        </ComboboxList>

        <p class="px-2 py-1.5 text-xs text-muted">
          Press Enter to select
        </p>
      </ComboboxContent>
    </Combobox>
  </UField>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Combobox`{lang="ts-type"} | The `div` around the input. Takes the variants (`size`, `color`, `variant`, `leading`, `trailing`...), `ui` and `class`, and the options of UI SDK's root. |
| `ComboboxInput`{lang="ts-type"}, `ComboboxTrigger`{lang="ts-type"} | The input and the button that opens the list. |
| `ComboboxClear`{lang="ts-type"} | A [Button](/docs/components/button) of the size of the combobox, with its props. With a `#render` slot it binds to what you render. |
| `ComboboxChips`{lang="ts-type"}, `ComboboxChip`{lang="ts-type"}, `ComboboxChipRemove`{lang="ts-type"}, `ComboboxChipsOverflow`{lang="ts-type"} | The chips of a multiple selection. |
| `ComboboxContent`{lang="ts-type"}, `ComboboxArrow`{lang="ts-type"} | The popup, a direct child of `Combobox`. |
| `ComboboxEmpty`{lang="ts-type"}, `ComboboxStatus`{lang="ts-type"}, `ComboboxSelectAll`{lang="ts-type"}, `ComboboxCreate`{lang="ts-type"} | The states of the list. |
| `ComboboxList`{lang="ts-type"}, `ComboboxGroup`{lang="ts-type"}, `ComboboxGroupLabel`{lang="ts-type"}, `ComboboxSeparator`{lang="ts-type"} | The list and its groups. |
| `ComboboxItem`{lang="ts-type"}, `ComboboxItemIcon`{lang="ts-type"}, `ComboboxItemText`{lang="ts-type"}, `ComboboxItemIndicator`{lang="ts-type"} | An item, with its `value` and `label`. |
| `ComboboxLeading`{lang="ts-type"}, `ComboboxValueText`{lang="ts-type"}, `ComboboxChipText`{lang="ts-type"}, `ComboboxInputGroup`{lang="ts-type"}, `ComboboxSelectAllIndicator`{lang="ts-type"}, `ComboboxItemWrapper`{lang="ts-type"}, `ComboboxItemDescription`{lang="ts-type"}, `ComboboxItemTrailing`{lang="ts-type"} | A `span` or a `div` of the theme, for layout. |
| `ComboboxLeadingIcon`{lang="ts-type"}, `ComboboxTrailingIcon`{lang="ts-type"}, `ComboboxChipRemoveIcon`{lang="ts-type"}, `ComboboxInputIcon`{lang="ts-type"}, `ComboboxCreateIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `ComboboxLeadingAvatar`{lang="ts-type"}, `ComboboxItemLeadingAvatar`{lang="ts-type"}, `ComboboxItemLeadingChip`{lang="ts-type"} | An [Avatar](/docs/components/avatar) or a [Chip](/docs/components/chip). |
| `ComboboxLabel`{lang="ts-type"} | A `label` for the input, outside a [Field](/docs/components/field). It has no class and renders inside the box of `Combobox`: for a styled label, wrap `Combobox` in a Field with a `label` instead, as above. |
| `ComboboxValue`{lang="ts-type"} | Renders no element: its slot gets the selected `value`, its `labels` and their `label`, which `max-labels` shortens. It has no class. |
| `ComboboxValueIcon`{lang="ts-type"} | The selected item's icon, copied from its `ComboboxItemIcon`. |
| `ComboboxItems`{lang="ts-type"} | Renders the items given to its `items` prop as the parts above. |

Inside a [Field](/docs/components/field) or a [ButtonGroup](/docs/components/button-group), `Combobox` takes its size, its error color and its place in the group from them, as `UCombobox` does.

::note
The module also exports `unstyled`, the same parts without a class.
::
## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attributes" target="_blank"}
This component also supports all native `<input>` HTML attributes. They land on the input, and `class` and `style` land on the box around it. With `input-in-content`, they land on the button.
::

### Slots

:component-slots

### Emits

:component-emits

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `inputRef`{lang="ts-type"} | `Ref<HTMLInputElement \| undefined>`{lang="ts-type"} |
| `triggerRef`{lang="ts-type"} | `Ref<HTMLButtonElement \| undefined>`{lang="ts-type"} |
| `listRef`{lang="ts-type"} | `Ref<HTMLElement \| undefined>`{lang="ts-type"} |

### Keyboard

| Key | Does |
| --- | ---- |
| Typing | Filters the items and opens the list |
| :kbd{value="ArrowDown"} :kbd{value="ArrowUp"} | Opens the list, then moves the highlight. Wraps unless `:loop="false"` |
| :kbd{value="Enter"} | Chooses the highlighted item |
| :kbd{value="Escape"} | Closes the list, then restores the label of the value |
| :kbd{value="Backspace"} | In an empty input with chips, removes the last chip |
| :kbd{value="ArrowLeft"} :kbd{value="ArrowRight"} | Moves between chips, reversed in right-to-left text |

## Theme

The parts follow UI SDK's Combobox: each one has a `data-slot` like `combobox-input` or `combobox-item`, and shows its state through data attributes such as `data-open`, `data-highlighted`, `data-selected` and `data-disabled`. The content has `data-starting-style` and `data-ending-style` while it opens and closes, which the theme transitions from, and `data-modality="keyboard"` while the keyboard moves the highlight.

:component-theme

## Changelog

:component-changelog
