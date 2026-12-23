---
title: Command
description: A command palette to search and run actions from the keyboard.
category: navigation
keywords:
  - command menu
  - cmdk
  - spotlight
  - global search
links:
  - label: Command
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/command
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Command.vue
---

## Usage

Use the `items` prop to list the commands. Typing in the search field narrows them and ranks the best matches first. Focus stays in the field: the arrow keys move the highlight and :kbd{value="Enter"} runs the highlighted command.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  items:
    - type: group
      label: Users
      items:
        - label: 'Benjamin Canac'
          description: 'benjamincanac'
          avatar:
            src: 'https://github.com/benjamincanac.png'
            loading: lazy
        - label: 'Hugo Richard'
          description: 'HugoRCD'
          avatar:
            src: 'https://github.com/HugoRCD.png'
            loading: lazy
        - label: 'Sébastien Chopin'
          description: 'atinux'
          avatar:
            src: 'https://github.com/atinux.png'
            loading: lazy
        - label: 'Romain Hamel'
          description: 'romhml'
          avatar:
            src: 'https://github.com/romhml.png'
            loading: lazy
    - type: separator
    - type: group
      label: Actions
      items:
        - label: 'Add new file'
          icon: 'i-lucide-file-plus'
          shortcut: 'mod+alt+n'
        - label: 'Add new folder'
          icon: 'i-lucide-folder-plus'
          shortcut: 'mod+alt+shift+n'
        - label: 'Add label'
          icon: 'i-lucide-tag'
          keywords:
            - tag
  class: 'flex-1 h-80'
---
::

### Items

Use the `items` prop as an array of entries. A string is a command whose label and value match. An object is one of:

- a command, with or without `type: 'item'`{lang="ts-type"}
- `{ type: 'group' }`{lang="ts-type"}, commands under an optional `label`
- `{ type: 'separator' }`{lang="ts-type"}, a line between commands or groups
- a command with [`items`](#pages), which opens a page of its own

A command takes the following properties:

- `label?: string`{lang="ts-type"}, the text the search matches
- `value?: string`{lang="ts-type"}, passed to `@action`. Defaults to the label, and must be unique across the list.
- [`keywords?: string[]`{lang="ts-type"}](#filter-and-keywords)
- `description?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `mirror?: boolean`{lang="ts-type"}, flips the icon in right-to-left text
- `avatar?: AvatarProps`{lang="ts-type"}
- `chip?: ChipProps`{lang="ts-type"}
- [`shortcut?: string`{lang="ts-type"}](#shortcuts)
- [`disabled?: boolean`{lang="ts-type"}](#disabled)
- [`loading?: boolean`{lang="ts-type"}](#with-pending-commands)
- [`items?: CommandItem[]`{lang="ts-type"}](#pages)
- [`placeholder?: string`{lang="ts-type"}](#pages)
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- [`onSelect?: (event: Event, details: ActionDetails) => unknown`{lang="ts-type"}](#run-a-command)
- `onClick?: (event: MouseEvent) => void`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemLeadingChip?: ClassNameValue, itemWrapper?: ClassNameValue, itemText?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue, itemTrailingIcon?: ClassNameValue, shortcut?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

You can pass any property from the [Link](/docs/components/link#props) component, like `to` or `target`. The command is then rendered as a link: :kbd{value="Enter"} follows it like a click.

::tip
Type your items with `CommandItem[]`{lang="ts-type"}. Custom fields go in its generic, like `CommandItem<{ id: number }>[]`{lang="ts-type"}, and reach the item slots typed.
::

### Run a command

Give a command an `onSelect` function, or listen to `@action` on the Command, which runs for every command with its `value`.

::component-example
---
collapse: true
name: 'command-action-example'
class: '!p-0'
---
::

The `onSelect` of a command runs first, with the event that ran it and its `details`. `details.source` says how the command was run, like `'mouse'`, `'keyboard'` or `'agent'`. Call `event.preventDefault()` there to skip `@action`. Return a Promise from either to [keep the command pending](#with-pending-commands) until it settles.

::note
Side effects belong in `onSelect` and `@action`, not in the `onClick` of a command or a `click` listener: a keyboard shortcut and an agent run a command without a click.
::

### Filter and keywords

The search matches the `label` and the `keywords` of each command. Use `keywords` for synonyms or names someone might type instead, like `['preferences']` for Settings. The matched letters of the label are marked.

The `filter` prop decides how typing narrows the list:

- `'fuzzy'`{lang="ts-type"} keeps the commands with the letters of the query in order, best matches first. It is the default.
- `'contains'`{lang="ts-type"} and `'startsWith'`{lang="ts-type"} match the text itself.
- A function returns a score, where `0` hides the command and higher scores rank first, or a boolean.
- `false`{lang="ts-type"} keeps every command, for results a server already filtered.

This function matches each word of the query to the start of a word, so `new fo` finds New folder:

::component-example
---
collapse: true
name: 'command-filter-example'
class: '!p-0'
---
::

::note
A function filter marks no letters, it only decides which commands stay.
::

### Pages

Give a command `items` to open them on a page of their own. The search field shows the `placeholder` of that command, and the back button goes back. :kbd{value="Backspace"} in the empty field goes back too, and :kbd{value="Escape"} clears the search first, then goes back.

Use the `v-model:pages` directive to read or set the stack of open pages, from the first page opened to the current one.

::component-example
---
collapse: true
name: 'command-pages-example'
class: '!p-0'
---
::

### Shortcuts

Use the `shortcut` property of a command to display its keys with [Kbd](/docs/components/kbd) components and set `aria-keyshortcuts`. `mod+s` reads as :kbd{value="⌘"} :kbd{value="S" class="ms-px"} on Apple platforms and :kbd{value="Ctrl"} :kbd{value="S" class="ms-px"} elsewhere.

The shortcut runs the command while the Command is in the page, even when the search hides it. A command with [`items`](#pages) shows only its chevron, not its keys.

::component-example
---
collapse: true
name: 'command-shortcuts-example'
class: '!p-0'
---
::

::warning
A shortcut is live, so it overrides the browser's own: leave out keys like :kbd{value="mod"} :kbd{value="F"} or :kbd{value="mod"} :kbd{value="R"}.
::

### Empty items

Use the `empty-items` prop to show other commands while the search is empty, like recent or suggested ones. They take the shape of `items`, and the search goes back to `items`.

::component-example
---
collapse: true
name: 'command-empty-items-example'
class: '!p-0'
---
::

### Input

Use the `input` prop to customize or hide the search field. Its `placeholder`, `icon` and `label` default to the [locale](/docs/getting-started/integrations/i18n/nuxt) and the search icon. Set `icon: false` to hide the icon. Its other attributes, like `data-testid` or `enterkeyhint`, go to the field.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  input:
    placeholder: 'Search an app...'
    icon: 'i-lucide-app-window'
  items:
    - label: 'Calendar'
      icon: 'i-lucide-calendar'
    - label: 'Music'
      icon: 'i-lucide-music'
    - label: 'Maps'
      icon: 'i-lucide-map'
  class: 'flex-1'
---
::

::note
Without the search field, the arrow keys have nothing to move the highlight from. Keep it unless you drive the Command from a [controller](#with-a-controller).
::

### Size

Use the `size` prop to change the size of the Command.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  size: 'xl'
  items:
    - label: 'Calendar'
      icon: 'i-lucide-calendar'
    - label: 'Music'
      icon: 'i-lucide-music'
    - label: 'Maps'
      icon: 'i-lucide-map'
  class: 'flex-1'
---
::

### Loading

Use the `loading` prop to show the loading icon in the search field. It also sets `status` to `'loading'`, which marks the list as busy.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  loading: true
  items:
    - label: 'Calendar'
      icon: 'i-lucide-calendar'
    - label: 'Music'
      icon: 'i-lucide-music'
    - label: 'Maps'
      icon: 'i-lucide-map'
  class: 'flex-1'
---
::

### Loading Icon

Use the `loading-icon` prop to customize the loading icon. Defaults to `i-lucide-loader-circle`.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  loading: true
  loadingIcon: 'i-lucide-loader'
  items:
    - label: 'Calendar'
      icon: 'i-lucide-calendar'
    - label: 'Music'
      icon: 'i-lucide-music'
    - label: 'Maps'
      icon: 'i-lucide-map'
  class: 'flex-1'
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

### Close

Use the `close` prop to display a [Button](/docs/components/button) to dismiss the Command. It emits `update:open` with `false`, for a Command inside a [Dialog](#within-a-dialog).

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  close:
    color: primary
    variant: outline
    class: 'rounded-full'
  items:
    - label: 'Calendar'
      icon: 'i-lucide-calendar'
    - label: 'Music'
      icon: 'i-lucide-music'
    - label: 'Maps'
      icon: 'i-lucide-map'
  class: 'flex-1'
---
::

### Close Icon

Use the `close-icon` prop to customize the close button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  close: true
  closeIcon: 'i-lucide-arrow-right'
  items:
    - label: 'Calendar'
      icon: 'i-lucide-calendar'
    - label: 'Music'
      icon: 'i-lucide-music'
    - label: 'Maps'
      icon: 'i-lucide-map'
  class: 'flex-1'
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

### Back

Use the `back` prop to customize or hide the back button (with `false` value) shown on a [page](#pages).

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - pages
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  pages:
    - 'Apps'
  back:
    color: primary
    variant: outline
    class: 'rounded-full'
  items:
    - label: 'Apps'
      items:
        - label: 'Calendar'
          icon: 'i-lucide-calendar'
        - label: 'Music'
          icon: 'i-lucide-music'
        - label: 'Maps'
          icon: 'i-lucide-map'
  class: 'flex-1'
---
::

### Back Icon

Use the `back-icon` prop to customize the back button [Icon](/docs/components/icon). Defaults to `i-lucide-arrow-left`.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - pages
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  pages:
    - 'Apps'
  backIcon: 'i-lucide-house'
  items:
    - label: 'Apps'
      items:
        - label: 'Calendar'
          icon: 'i-lucide-calendar'
        - label: 'Music'
          icon: 'i-lucide-music'
        - label: 'Maps'
          icon: 'i-lucide-map'
  class: 'flex-1'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.arrowLeft` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.arrowLeft` key.
:::
::

### Keyboard navigation

The first command is highlighted, and the best match while typing, so :kbd{value="Enter"} runs it. Set the `auto-highlight` prop to `false` to wait for an arrow key or the pointer. The arrow keys wrap from the last command to the first, set the `loop` prop to `false` to stop at the ends.

| Key | Does |
| --- | --- |
| Typing | Filters the commands and highlights the best match |
| :kbd{value="ArrowDown"} :kbd{value="ArrowUp"} | Moves the highlight |
| :kbd{value="PageDown"} :kbd{value="PageUp"} | Moves the highlight by a page |
| :kbd{value="command"} :kbd{value="ArrowDown"} :kbd{value="ArrowUp"} | On macOS, moves the highlight to the last or first command |
| :kbd{value="Home"} :kbd{value="End"} | Move the caret in the search, not the highlight |
| :kbd{value="Enter"} | Runs the highlighted command, or follows it when it is a link |
| :kbd{value="Escape"} | Clears the search, then goes back a page |
| :kbd{value="Backspace"} | In an empty search, goes back a page and restores its search |
| A command's shortcut | Runs it while the Command is in the page, even when the search hides it |

### Disabled

Use the `disabled` property of a command to keep it from running. The arrow keys and the pointer skip it.

::component-code
---
prettier: true
collapse: true
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - CommandItem[]
class: '!p-0'
props:
  items:
    - label: 'Calendar'
      icon: 'i-lucide-calendar'
    - label: 'Music'
      icon: 'i-lucide-music'
      disabled: true
    - label: 'Maps'
      icon: 'i-lucide-map'
  class: 'flex-1'
---
::

## Examples

### Control the highlighted command

Use the `v-model` directive to read or set the highlighted command by its value. `null` highlights nothing until an arrow key, the pointer or the search moves the highlight, so start it on a command to keep `auto-highlight` on load.

::component-example
---
collapse: true
name: 'command-highlight-example'
class: '!p-0'
---
::

::tip
`@value-change` runs before `v-model` updates, with the `reason` and the `index` of the command in its second argument. Call `details.cancel()` to keep the highlight.
::

### Control the search

Use the `v-model:query` directive to read or set the search. `@query-change` runs before it, with the `reason` of the change.

::component-example
---
collapse: true
name: 'command-query-example'
class: '!p-0'
---
::

### With fetched items

Fetch the commands as the user types and set the `filter` prop to `false` to keep the order of the server. The auto-imported [`useAsyncOptions`](https://ui-sdk.dev/docs/vue/utilities/async-options) composable waits for typing to pause and cancels a request that a newer search replaces. Use the `loading` prop for the icon while results load, and pass the `status` so the list says when they fail.

::component-example
---
collapse: true
name: 'command-fetch-example'
class: '!p-0'
---
::

### With more results on scroll

Listen to `@load-more` to fetch the next page when the highlight or scrolling reaches the last command. It doesn't run again for the same commands, unless the last load failed. Use the `status` slot to describe what loads, in a live region under the list.

::component-example
---
collapse: true
name: 'command-load-more-example'
class: '!p-0'
---
::

::note
Without the `status` slot, screen readers hear the number of results after typing pauses. Set the `announcement` prop to a function to change what they hear.
::

### With pending commands

Return a Promise from the `onSelect` of a command or from `@action` to keep the command pending until it settles. It shows the loading icon and gets `data-pending` and `aria-busy`, and running it again does nothing. A rejection is the `error` of the command in the item slots, until it runs again.

After a second, screen readers hear the `pending-announcement` prop, which comes from the [locale](/docs/getting-started/integrations/i18n/nuxt) by default.

::component-example
---
collapse: true
name: 'command-pending-example'
class: '!p-0'
---
::

::tip
Use the `loading` property of a command to show the loading icon yourself.
::

### With virtualization

Use the `virtualize` prop to render only the commands in view, for large lists. Rows aren't measured and groups are flattened. Pass an object to set the `overscan` and an `estimate` function that gives the height of a row in pixels from its index, the item height of the `size` by default. The index is the position of the row among the commands shown, filtered and with groups flattened, not in `items`. The list is laid out again when the number of rows or the `estimate` function changes. Rows are windowed by UI SDK's [`createVirtualizer`](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer), which follows the scroll position and the size of the list.

::component-example
---
collapse: true
name: 'command-virtualize-example'
class: '!p-0'
---
::

### With a controller

Use `createCommandController()` to read and drive the Command from anywhere, and pass it as the `controller` prop. It reads and sets the highlight, the search and the pages, opens a page with `push()`, goes back with `pop()`, runs a command with `run()` and focuses the search with `focus()`.

::component-example
---
collapse: true
name: 'command-controller-example'
class: '!p-0'
---
::

### Within a Popover

You can use the Command inside the content of a [Popover](/docs/components/popover). Close it from `@action`.

::component-example
---
collapse: true
name: 'popover-command-example'
---
::

### Within a Dialog

You can use the Command inside the content of a [Dialog](/docs/components/dialog). The Dialog moves focus to the search field, handles dismissal and gives focus back to its trigger. Give the Dialog a `title`, read by screen readers only with the `#content` slot, and a `trigger.shortcut` like :kbd{value="mod"} :kbd{value="K"} to open it from anywhere.

::component-example
---
collapse: true
name: 'dialog-command-example'
---
::

::note
This example uses `useAsyncOptions` and calls `reload()` when the Dialog opens, so it only loads the users once it is used.
::

### With full-text search

You can build a documentation search on top of [`@nuxt/content`](https://content.nuxt.com) with a Command inside a [Dialog](/docs/components/dialog). Its full-text search returns sections with highlighted snippets: set the `filter` prop to `false` to keep them all, and render each snippet through a slot rather than `v-html`, so the page content stays text.

::component-example
---
collapse: true
name: 'command-full-text-search-example'
---
::

::note
This example uses [`useSearchCollection`](https://content.nuxt.com/docs/utils/use-search-collection) with `immediate: false` to only load the search index when the Dialog opens. Any async function that returns the same results works, such as the `search` of `useNuxtContentWorker` on `@nuxt/content` v4.
::

::tip
Open it from anywhere with a [`defineShortcuts`](/docs/composables/define-shortcuts) on `mod+k`, and keep `open` in a [`useState`](https://nuxt.com/docs/api/composables/use-state) when the button lives in another component:

```ts
const open = useState('search', () => false)

defineShortcuts({
  'mod+k': () => {
    open.value = true
  }
})
```
::

### Within a Drawer

You can use the Command inside the content of a [Drawer](/docs/components/drawer).

::component-example
---
collapse: true
name: 'drawer-command-example'
---
::

### Listen open state

When using the `close` prop, you can listen to the `update:open` event when the button is clicked.

::component-example
---
collapse: true
name: 'command-open-example'
---
::

::note
This can be useful when using the Command inside a [Dialog](/docs/components/dialog) for example.
::

### With footer slot

Use the `#footer` slot to add custom content at the bottom of the Command, like keyboard shortcuts help or additional actions.

::component-example
---
collapse: true
name: 'command-footer-slot-example'
class: '!p-0'
---
::

### With custom slot

Use the `slot` property to customize a specific command.

You have access to the following slots:

- `#{{ item.slot }}`{lang="ts-type"}
- `#{{ item.slot }}-leading`{lang="ts-type"}
- `#{{ item.slot }}-label`{lang="ts-type"}
- `#{{ item.slot }}-description`{lang="ts-type"}
- `#{{ item.slot }}-trailing`{lang="ts-type"}

::component-example
---
collapse: true
name: 'command-custom-slot-example'
class: '!p-0'
---
::

::tip{to="#slots"}
You can also use the `#item`, `#item-leading`, `#item-label`, `#item-description` and `#item-trailing` slots to customize all commands. The label slots get the `segments` of the label, each `matched` or not, to mark the search yourself. Every item slot gets whether the command is `highlighted` or `disabled`.
::

## Parts

The Command renders its commands from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/command`. Each one comes with the classes of the Command theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/command) of the same name.

```vue
<script setup lang="ts">
import { Command, CommandInputGroup, CommandInput, CommandInputIcon, CommandEmpty, CommandList, CommandGroup, CommandGroupLabel, CommandItem, CommandItemIcon, CommandItemWrapper, CommandItemText, CommandItemTrailing, CommandShortcut } from '@nuxt/ui/command'
</script>

<template>
  <Command size="sm" @action="(value) => console.log(value)">
    <CommandInputGroup>
      <CommandInput placeholder="Search..." />
      <CommandInputIcon name="i-lucide-search" />
    </CommandInputGroup>

    <CommandEmpty>No results</CommandEmpty>

    <CommandList>
      <CommandGroup>
        <CommandGroupLabel>Files</CommandGroupLabel>

        <CommandItem value="new-file" shortcut="mod+alt+n">
          <CommandItemIcon>
            <UIcon name="i-lucide-file-plus" />
          </CommandItemIcon>

          <CommandItemWrapper>
            <CommandItemText>New file</CommandItemText>
          </CommandItemWrapper>

          <CommandItemTrailing>
            <CommandShortcut>
              <UKbd value="mod" />
              <UKbd value="alt" />
              <UKbd value="n" />
            </CommandShortcut>
          </CommandItemTrailing>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Command`{lang="ts-type"} | The `div` around the command. Takes the variants (`size`, `loading`), `ui`, and the options of UI SDK's root. |
| `CommandInputGroup`{lang="ts-type"}, `CommandInput`{lang="ts-type"}, `CommandInputIcon`{lang="ts-type"} | The search field, the `div` around it and its [Icon](/docs/components/icon). |
| `CommandBack`{lang="ts-type"}, `CommandClose`{lang="ts-type"} | A [Button](/docs/components/button) with the classes of the theme. Wire them to `controller.pop()` and to what closes the command. |
| `CommandEmpty`{lang="ts-type"}, `CommandStatus`{lang="ts-type"} | What shows while nothing matches, and the live region for loading and result counts. |
| `CommandList`{lang="ts-type"}, `CommandPage`{lang="ts-type"}, `CommandItems`{lang="ts-type"} | The `div` that scrolls the commands, a page of commands, and the commands of `items` rendered for you. |
| `CommandGroup`{lang="ts-type"}, `CommandGroupLabel`{lang="ts-type"}, `CommandSeparator`{lang="ts-type"} | A group of commands. |
| `CommandItem`{lang="ts-type"}, `CommandItemIcon`{lang="ts-type"}, `CommandItemText`{lang="ts-type"}, `CommandShortcut`{lang="ts-type"} | A command and the parts inside it. `CommandItemText` marks the letters the search matched. |
| `CommandItemWrapper`{lang="ts-type"}, `CommandItemDescription`{lang="ts-type"}, `CommandItemTrailing`{lang="ts-type"}, `CommandFooter`{lang="ts-type"} | A `span` or a `div` of the theme, for layout. |
| `CommandItemTrailingIcon`{lang="ts-type"}, `CommandItemLeadingAvatar`{lang="ts-type"}, `CommandItemLeadingChip`{lang="ts-type"} | An [Icon](/docs/components/icon), an [Avatar](/docs/components/avatar) and a [Chip](/docs/components/chip). |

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

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `ComputedRef<CommandController>`{lang="ts-type"} |
| `listRef`{lang="ts-type"} | `ComputedRef<HTMLElement \| undefined>`{lang="ts-type"} |

## Theme

:component-theme

The parts of the Command carry state attributes to style them from the `ui` prop:

| Part | Attributes |
| --- | --- |
| `root` | `data-loading`, `data-modality` |
| `list` | `data-has-icons` |
| `item` | `data-highlighted`, `data-disabled`, `data-pending`, `data-has-icon` |
| `itemText` | `data-matched` |
| `itemIcon` | `data-mirror` |
| `empty` | `data-empty`, `data-loading` |

## Changelog

:component-changelog
