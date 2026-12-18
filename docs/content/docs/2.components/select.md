---
description: A select element to choose from a list of options.
category: form
keywords:
  - dropdown
  - picker
links:
  - label: Select
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/select
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Select.vue
---

## Usage

Use the `v-model` directive to control the value of the Select or the `default-value` prop to set the initial value when you do not need to control its state.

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
An empty value is `null`, or an empty array with `multiple`.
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
- [`keywords?: string[]`{lang="ts-type"}](#input)
- `description?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](#with-icons-in-items)
- [`mirror?: boolean`{lang="ts-type"}](#value-icon)
- [`avatar?: AvatarProps`{lang="ts-type"}](#with-avatar-in-items)
- [`chip?: ChipProps`{lang="ts-type"}](#with-chip-in-items)
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemLeadingChip?: ClassNameValue, itemWrapper?: ClassNameValue, itemText?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue, itemIndicator?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

::component-code
---
ignore:
  - modelValue
  - items
  - class
  - ui
external:
  - items
  - modelValue
externalTypes:
  - SelectItem[]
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
  class: 'w-48'
  ui:
    content: 'min-w-fit'
---
::

::caution
The `v-model` directive and the `default-value` prop hold the `value` of the item, not the object.
::

::tip{to="#with-object-values"}
The `value` of an item can be an object. Type the fields you add to an item with `SelectItem<string, { email: string }>[]`{lang="ts-type"} to read them typed in the item slots.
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
  - SelectItem[]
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
  class: 'w-48'
---
::

::note
With the Select focused, typing selects the next item whose label starts with the text without opening the list. With the list open, typing moves the highlight. The keyboard skips disabled items.
::

### Multiple

Use the `multiple` prop to allow multiple selections. The value is an array, and the list stays open as items toggle.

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

The labels are separated by a comma in the trigger. Use the `max-labels` prop to count the labels past a number, and the `get-more-label` prop to write that count.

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
    - Done
  multiple: true
  maxLabels: 1
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::tip{to="#with-custom-value"}
The `#default` slot receives the `labels` of the selection to write your own summary.
::

### Placeholder

Use the `placeholder` prop to set the text shown while nothing is selected.

::component-code
---
prettier: true
ignore:
  - items
  - class
external:
  - items
props:
  placeholder: 'Select status'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Input

Use the `input` prop to display a search field in the list. Typing filters the items and highlights the first match, the arrow keys move the highlight while focus stays in the field, and closing the list empties it.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - input
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  input: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

You can pass an object with `placeholder`, `icon`, `label` and `class` to customize the field. Its other attributes, like `data-testid` or `enterkeyhint`, go to the field.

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
  input:
    placeholder: 'Find a status…'
    icon: 'i-lucide-search'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::tip
The field takes focus when the list opens, except on a tap so no on-screen keyboard appears. Set `initialFocus` in the `content` prop to choose where focus starts, like `'content'` to keep it on the list, and `finalFocus` to choose where it goes when the list closes.
::

Use the `filter` prop to change how the field narrows the list: `contains` (default), `startsWith`, a function of the item and the text, or `false` to keep every item when [a server already filtered them](#with-searched-items). Matching ignores case and accents.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - input
  - class
external:
  - items
  - modelValue
items:
  filter:
    - contains
    - startsWith
props:
  modelValue: 'Backlog'
  input: true
  filter: startsWith
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::note
Add `keywords` to an item for more words the search matches, like `['team']`{lang="ts-type"} for a plan called Pro. Groups with no matching item hide.
::

::tip{to="#with-highlighted-matches"}
The label of an item shows what the search matched in a stronger text.
::

Use the `v-model:query` directive to control the text of the field, or the `default-query` prop to set its initial value.

### Clear

Use the `clear` prop to display a clear button beside the trigger while there is a value. It clears the value to `null`, or to an empty array with `multiple`, and returns focus to the trigger.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - clear
  - class
external:
  - items
  - modelValue
props:
  modelValue: 'Backlog'
  clear: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

You can pass any property from the [Button](/docs/components/button) component to customize it, and `keepMounted` to keep it in the page while there is nothing to clear.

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
  clear:
    icon: 'i-lucide-eraser'
    color: 'primary'
    variant: 'soft'
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

Use the `clear-icon` prop to customize the icon. Defaults to `i-lucide-x`.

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

### Select All

With `multiple`, use the `select-all` prop to display an option that selects or clears every enabled item. It shows a mixed state while only some are selected.

::component-code
---
prettier: true
ignore:
  - modelValue
  - items
  - multiple
  - selectAll
  - class
external:
  - items
  - modelValue
props:
  modelValue:
    - Backlog
  multiple: true
  selectAll: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

You can pass an object with `label` and `class`. The `#select-all` slot replaces the content of the option, its label and its indicator, and gets the `state` of UI SDK's `SelectSelectAll`: `checked`, `indeterminate`, `highlighted` and `disabled`. An option for each group takes the [parts](#with-select-all-in-groups).

::note
A [virtualized](#with-virtualization) list renders no select all option.
::

### Value Icon

Use the `value-icon` prop to display the icon of the selected item in the trigger.

::component-code
---
collapse: true
ignore:
  - modelValue
  - items
  - valueIcon
  - class
external:
  - items
  - modelValue
externalTypes:
  - SelectItem[]
props:
  modelValue: 'start'
  valueIcon: true
  items:
    - label: 'Start'
      value: 'start'
      icon: 'i-lucide-text-align-start'
      mirror: true
    - label: 'Center'
      value: 'center'
      icon: 'i-lucide-text-align-center'
    - label: 'End'
      value: 'end'
      icon: 'i-lucide-text-align-end'
      mirror: true
  class: 'w-48'
---
::

::note
The `mirror` property of an item flips its icon in right-to-left text, for icons that point a way like arrows.
::

### Content

Use the `content` prop to control how the Select content is positioned, like its `align` or `side` for example. It flips to the other side when there isn't room.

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
  class: 'w-48'
---
::

::note
The content also takes `alignOffset`, `collisionPadding`, `arrowPadding`, an `anchor` to position against instead of the trigger and `keepMounted` to keep the closed list in the page.
::

Set `alignItemWithTrigger` to place the selected item over the trigger, like a native select on macOS. It falls back to the normal placement when opened by touch or when there isn't enough room.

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
  modelValue: 'Todo'
  content:
    alignItemWithTrigger: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Arrow

Use the `arrow` prop to display an arrow on the Select.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - class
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
  class: 'w-48'
---
::

### Presentation

Use the `presentation` prop to open the list in a bottom sheet that can be swiped away with `sheet`, or to do that on small touch screens only with `auto`. Defaults to `popover`.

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
items:
  presentation:
    - popover
    - sheet
    - auto
props:
  modelValue: 'Backlog'
  presentation: sheet
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

::note
A sheet locks scrolling and makes the page behind it inert unless `modal` is `false`.
::

### Modal

By default, pressing outside closes the list without activating what is behind it, and the page still scrolls. Use the `modal` prop to also lock scrolling and make the rest of the page inert, or set it to `false` to let outside presses reach what they hit.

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
  modal: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Virtual Focus

Use the `virtual-focus` prop to keep the focus on the trigger while the list is open, like a native select. The arrow keys, Home, End and typing move a highlight through the items, and the trigger points at it with `aria-activedescendant`. A search input in the list still takes the focus.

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
  virtualFocus: true
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Color

Use the `color` prop to change the ring color when the Select is focused.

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

### Variant

Use the `variant` prop to change the variant of the Select.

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
  variant: subtle
  highlight: false
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
---
::

### Size

Use the `size` prop to change the size of the Select.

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

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the Select.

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
  icon: 'i-lucide-search'
  size: md
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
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
  - class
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
  class: 'w-48'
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
  - class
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

### Avatar

Use the `avatar` prop to show an [Avatar](/docs/components/avatar) inside the Select.

::component-code
---
prettier: true
ignore:
  - items
  - modelValue
  - class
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
  class: 'w-48'
---
::

### Loading

Use the `loading` prop to show a loading icon on the Select.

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
  loading: true
  trailing: false
  items:
    - Backlog
    - Todo
    - In Progress
    - Done
  class: 'w-48'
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
  - class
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

Use the `disabled` prop to disable the Select. It can't be focused or changed and doesn't submit a value.

::component-code
---
prettier: true
ignore:
  - items
  - placeholder
  - class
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
  class: 'w-48'
---
::

Use the `read-only` prop to keep the Select focusable and its value submitted, but stop changes.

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

You can use the `icon` property to display an [Icon](/docs/components/icon) inside the items.

::component-example
---
collapse: true
name: 'select-items-icon-example'
---
::

::note
In this example, the `value-icon` prop shows the icon of the selected item in the trigger.
::

::tip
You can also use the `#leading` slot and its `item` prop to display the selected icon.
::

### With avatar in items

You can use the `avatar` property to display an [Avatar](/docs/components/avatar) inside the items.

::component-example
---
collapse: true
name: 'select-items-avatar-example'
---
::

::note
In this example, the avatar is computed from the selected value.
::

::tip
You can also use the `#leading` slot and its `item` prop to display the selected avatar.
::

### With chip in items

You can use the `chip` property to display a [Chip](/docs/components/chip) inside the items.

::component-example
---
collapse: true
name: 'select-items-chip-example'
---
::

::note
In this example, the `#leading` slot uses its `item` prop to display the chip of the selected item.
::

### With object values

A value can be an object. Use the `item-to-value` prop to return the string that identifies and submits it, `item-to-label` to return the text shown in the trigger, and `is-item-equal-to-value` to match an item with a selected value that is another copy of the object.

::component-example
---
collapse: true
name: 'select-object-values-example'
---
::

### With custom value

Use the `#default` slot to customize the trigger. It receives the `modelValue`, the selected `item`, its `label` and each of the `labels`, with the state of the trigger: `open`, `disabled`, `readOnly`, `required` and `placeholder`.

::component-example
---
name: 'select-labels-example'
---
::

### With select all in groups

Use the [parts](#parts) to display an option that selects or clears the items of each group. Inside a `SelectGroup`, `SelectSelectAll` covers the items of that group.

::component-example
---
collapse: true
name: 'select-select-all-groups-example'
---
::

### With recent items

Use the `empty-items` prop to show other items while the search field is empty, like recent choices. It needs the `input` prop.

::component-example
---
name: 'select-empty-items-example'
---
::

### With highlighted matches

The `#item-label` slot receives the label in `segments`, each marked when the search matched it.

::component-example
---
name: 'select-match-example'
---
::

::tip
Without the slot, the matches are wrapped in a `<mark>` you can style from the `ui` prop, like `:ui="{ itemText: '[&_mark]:text-accent-default' }"`.
::

### With virtualization

Use the `virtualize` prop to render only the rows in view, for large lists. Every item stays in `items`, so the search and the keyboard know them all. Rows are windowed by UI SDK's [`createVirtualizer`](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer), which follows the scroll position and the size of the list.

::component-example
---
name: 'select-virtualize-example'
---
::

::warning
Rows aren't measured and groups are flattened. You can pass an object with an `estimate` function that gives the height of a row in pixels from its index, which defaults to the item height of the `size`, and `overscan` for the number of rows rendered past each edge. The index is the position of the row in the filtered list, with groups flattened, not in `items`. The list is laid out again when the number of rows or the `estimate` function changes.
::

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'select-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Select by pressing :kbd{value="O"}.
::

### With a controller

Use the `createSelectController` composable and the `controller` prop to open, read or change the Select from outside its component. Its `open()` method returns a promise that resolves once the list closes.

Pass the same controller to a `SelectTrigger` part of `@nuxt/ui/select` to open the list from another button. It gets `aria-expanded` and `aria-controls`, and the focus comes back to it when the list closes.

::component-example
---
name: 'select-controller-example'
---
::

### Cancel a change

The `value-change`, `open-change` and `query-change` events run before the `v-model` updates. Their second argument gives the `reason` of the change, like `item-press`, `list-navigation` or `clear-press`, and a `cancel()` function to refuse it.

::component-example
---
name: 'select-value-change-example'
---
::

### Control dismissal

Set the `dismissible` prop to `false` to stop the :kbd{value="Escape"} key, an outside press, focus leaving and a sheet's swipe from closing the list. The `dismiss-attempt` event runs for each refused dismissal with its `reason`.

::component-example
---
name: 'select-dismiss-example'
---
::

### With fetched items

You can fetch items from an API and use them in the Select.

::component-example
---
name: 'select-fetch-example'
collapse: true
---
::

::note
This example loads the items with the auto-imported [`useAsyncOptions`](https://ui-sdk.dev/docs/vue/utilities/async-options) composable, only when the menu first opens. It cancels the request when the component unmounts.
::

### With searched items

When the server filters the items, set the `filter` prop to `false` to keep every item it returns, pass the query of `@query-change` to your request and its state to the `status` prop. [`useAsyncOptions`](https://ui-sdk.dev/docs/vue/utilities/async-options) waits for typing to pause and cancels a request that a newer search replaces. The `#empty` slot receives the `query` and whether it is `loading`.

::component-example
---
name: 'select-search-fetch-example'
collapse: true
---
::

::note
Result counts are announced to screen readers once typing pauses. Use the `announcement` prop to change the words.
::

### With infinite scroll

The `load-more` event runs when the highlight or scrolling reaches the last item, so the next page can load. `useAsyncOptions` passes the `page` to load and appends it. The `#status` slot renders a live region under the list with the `status`, whether it is `loading` and the `count` of items shown.

::component-example
---
prettier: true
collapse: true
overflowHidden: true
name: 'select-infinite-scroll-example'
---
::

### In a form

Use the `name` prop to submit the value with a form, with one entry per value with `multiple`. The `required` prop blocks submission until something is selected, and a reset restores the `default-value`. The label of a [Field](/docs/components/field) names the Select, and a click on it opens the list.

::component-example
---
name: 'select-form-example'
collapse: true
---
::

::note
Use the `form` prop to associate the Select with a form it sits outside of, and the `auto-complete` prop to hint the browser's autofill, like `country`. Without a visible label, name the Select with `aria-label`.
::

### With full content width

The content is as wide as the trigger and as tall as the space under it, up to `15rem`, then it scrolls. You can expand the content to the full width of its items by adding the `min-w-fit` class on the `ui.content` slot.

::component-example
---
name: 'select-content-width-example'
collapse: true
---
::

::tip
You can also change the content width globally in your `app.config.ts`:

```ts
export default defineAppConfig({
  ui: {
    select: {
      slots: {
        content: 'min-w-fit'
      }
    }
  }
})
```
::

::note
The content exposes the `--anchor-width`, `--anchor-height`, `--available-width`, `--available-height` and `--transform-origin` CSS variables to size and animate it.
::

### In a container

The list renders in place and shows in the browser's top layer, so no ancestor clips or covers it. Use the `container` prop to render it into another element, like a container inside a shadow root or an iframe.

### With styled states

The parts of the Select set attributes you can target from the `ui` prop or your own CSS:

| Slot | Attributes |
| ---- | ---------- |
| `trigger` | `data-open`, `data-closed`, `data-placeholder`, `data-disabled`, `data-readonly`, `data-required` |
| `value` | `data-placeholder` |
| `clear` | `data-disabled` |
| `content` | `data-open`, `data-closed`, `data-starting-style`, `data-ending-style`, `data-presentation`, `data-side`, `data-align`, `data-modality`, `data-has-icons` |
| `item` | `data-highlighted`, `data-selected`, `data-disabled`, `data-has-icon` |
| `itemText` | `data-matched` |
| `itemIndicator` | `data-selected` |
| `itemIcon` | `data-mirror` |
| `selectAll` | `data-highlighted`, `data-unchecked`, `data-disabled` |
| `empty` | `data-empty`, `data-loading` |
| `status` | `data-loading` |
| `arrow` | `data-open`, `data-closed`, `data-side`, `data-arrow-clamped` |

::note
The content animates with a transition from `data-starting-style` and to `data-ending-style`. The `open-change-complete` event runs once it has finished opening or closing. As a sheet, it sets the `--drawer-progress`, `--drawer-dim`, `--drawer-expand` and `--drawer-stack` CSS variables as it moves, and reads `--sheet-backdrop`.
::

## Parts

The Select renders its trigger and its list from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/select`. Each one comes with the classes of the Select theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/select) of the same name.

```vue
<script setup lang="ts">
import { Select, SelectTrigger, SelectValue, SelectTrailing, SelectTrailingIcon, SelectContent, SelectList, SelectItem, SelectItemWrapper, SelectItemText, SelectItemIndicator } from '@nuxt/ui/select'

const items = ['Backlog', 'Todo', 'In Progress', 'Done']
const value = ref('Backlog')
</script>

<template>
  <UField label="Status">
    <Select v-model:value="value" :items="items" size="lg" trailing>
      <SelectTrigger>
        <SelectValue />

        <SelectTrailing>
          <SelectTrailingIcon name="i-lucide-chevron-down" />
        </SelectTrailing>
      </SelectTrigger>

      <SelectContent>
        <p class="px-2 py-1.5 text-xs text-muted">
          Pick a status
        </p>

        <SelectList>
          <SelectItem v-for="item in items" :key="item" :value="item" :label="item">
            <SelectItemWrapper>
              <SelectItemText />
            </SelectItemWrapper>

            <SelectItemIndicator />
          </SelectItem>
        </SelectList>
      </SelectContent>
    </Select>
  </UField>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Select`{lang="ts-type"} | The `div` around the trigger. Takes the variants (`size`, `color`, `variant`, `leading`, `trailing`...), `ui` and `class`, and the options of UI SDK's root. |
| `SelectTrigger`{lang="ts-type"}, `SelectValue`{lang="ts-type"}, `SelectValueIcon`{lang="ts-type"} | The button that opens the list, and what it shows. |
| `SelectClear`{lang="ts-type"} | A [Button](/docs/components/button) of the size of the select, with its props. With a `#render` slot it binds to what you render. |
| `SelectContent`{lang="ts-type"}, `SelectArrow`{lang="ts-type"} | The popup, a direct child of `Select`. |
| `SelectInput`{lang="ts-type"}, `SelectEmpty`{lang="ts-type"}, `SelectStatus`{lang="ts-type"}, `SelectSelectAll`{lang="ts-type"} | The search input and the states of the list. |
| `SelectList`{lang="ts-type"}, `SelectGroup`{lang="ts-type"}, `SelectGroupLabel`{lang="ts-type"}, `SelectSeparator`{lang="ts-type"} | The list and its groups. |
| `SelectItem`{lang="ts-type"}, `SelectItemIcon`{lang="ts-type"}, `SelectItemText`{lang="ts-type"}, `SelectItemIndicator`{lang="ts-type"} | An item, with its `value` and `label`. |
| `SelectLeading`{lang="ts-type"}, `SelectTrailing`{lang="ts-type"}, `SelectInputGroup`{lang="ts-type"}, `SelectSelectAllIndicator`{lang="ts-type"}, `SelectItemWrapper`{lang="ts-type"}, `SelectItemDescription`{lang="ts-type"}, `SelectItemTrailing`{lang="ts-type"} | A `span` or a `div` of the theme, for layout. |
| `SelectLeadingIcon`{lang="ts-type"}, `SelectTrailingIcon`{lang="ts-type"}, `SelectInputIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `SelectLeadingAvatar`{lang="ts-type"}, `SelectItemLeadingAvatar`{lang="ts-type"}, `SelectItemLeadingChip`{lang="ts-type"} | An [Avatar](/docs/components/avatar) or a [Chip](/docs/components/chip). |
| `SelectLabel`{lang="ts-type"} | A `div` that names the trigger, outside a [Field](/docs/components/field). It has no class: for a styled label, wrap `Select` in a Field with a `label` instead, as above. |
| `SelectScrollUpArrow`{lang="ts-type"}, `SelectScrollDownArrow`{lang="ts-type"} | A `div` around the items in `SelectList` that scrolls the list while the pointer rests on it, hidden at the end. It has no class. |
| `SelectItems`{lang="ts-type"} | Renders the items given to its `items` prop as the parts above. |

Inside a [Field](/docs/components/field) or a [ButtonGroup](/docs/components/button-group), `Select` takes its size, its error color and its place in the group from them, as `USelect` does.

::note
The module also exports `unstyled`, the same parts without a class.
::
## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attributes" target="_blank"}
This component also supports all native `<button>` HTML attributes. They land on the trigger, and `class` and `style` land on the root.
::

### Slots

:component-slots

### Emits

:component-emits

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `triggerRef`{lang="ts-type"} | `Ref<HTMLButtonElement \| undefined>`{lang="ts-type"} |
| `listRef`{lang="ts-type"} | `Ref<HTMLElement \| undefined>`{lang="ts-type"} |

## Theme

:component-theme

## Changelog

:component-changelog
