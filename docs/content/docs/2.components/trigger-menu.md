---
title: TriggerMenu
description: A textarea that suggests what to insert when typing a trigger such as @, / or #.
category: form
keywords:
  - mention
  - slash command
  - suggestion
links:
  - label: TriggerMenu
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/trigger-menu
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/TriggerMenu.vue
---

## Usage

Use the `triggers` prop to list the texts that open the menu and what each one suggests. The menu opens at the caret, narrows as you type and inserts the choice into the text.

::component-code
---
prettier: true
ignore:
  - triggers
  - placeholder
  - aria-label
external:
  - triggers
props:
  triggers:
    - char: '@'
      items:
        - value: 'benjamincanac'
          label: 'Benjamin Canac'
        - value: 'atinux'
          label: 'Sébastien Chopin'
        - value: 'romhml'
          label: 'Romain Hamel'
  placeholder: 'Type @ to mention someone…'
  aria-label: 'Message'
class: 'w-80'
---
::

Use the `v-model` directive to control the text, or the `default-value` prop to set it once.

::tip
Use this over a [`Textarea`](/docs/components/textarea) to take advantage of UI SDK's [`TriggerMenu`](https://ui-sdk.dev/docs/vue/components/trigger-menu) component, which matches the trigger at the caret, filters, loads items and asks for a command's arguments.
::

::note
To suggest into the [Editor](/docs/components/editor), use the [EditorMentionMenu](/docs/components/editor-mention-menu), [EditorSuggestionMenu](/docs/components/editor-suggestion-menu) and [EditorEmojiMenu](/docs/components/editor-emoji-menu) components, which render a TriggerMenu on the editor.
::

::caution
Name the textarea: wrap the TriggerMenu in a [Field](/docs/components/field) with a `label`, or pass an `aria-label`.
::

### Triggers

Each trigger takes the following properties:

- `char: string`{lang="ts-type"}: the text that opens the menu, like `'@'`, `'/'` or `'[['`.
- `items?: TriggerMenuItem[] | (query, { signal }) => TriggerMenuItem[] | Promise<TriggerMenuItem[]>`{lang="ts-type"}: the suggestions, or a function that loads them.
- `filter?: 'contains' | 'startsWith' | false | ((item, query) => boolean)`{lang="ts-type"}: how typing narrows the items. Defaults to `'contains'`{lang="ts-type"}. Loaded items aren't filtered.
- `maxVisible?: number`{lang="ts-type"}: how many items show at most, after filtering.
- `boundary?: 'start' | 'line' | 'word' | 'anywhere'`{lang="ts-type"}: where the trigger may start. Defaults to `'word'`{lang="ts-type"}.
- `spaces?: boolean | number`{lang="ts-type"}: whether the query may contain spaces, or up to how many words.
- `pattern?: RegExp`{lang="ts-type"}: the characters the query may contain.
- `maxLength?: number`{lang="ts-type"}: the longest query before the match ends.
- `insert?: (item, details) => string | TokenInsert`{lang="ts-type"}: what replaces the trigger and the query. Defaults to the trigger, the label and a space.
- `type?: string`{lang="ts-type"}: the kind of token an editor inserts. Defaults to `'mention'`{lang="ts-type"}.

### Items

Use `items` as an array of strings, or of objects with the following properties:

- `value: string`{lang="ts-type"}
- `label: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- [`icon?: string`{lang="ts-type"}](/docs/components/icon)
- `mirror?: boolean`{lang="ts-type"}: flips the icon in right-to-left text, for icons that point a way, like arrows.
- [`avatar?: AvatarProps`{lang="ts-type"}](/docs/components/avatar)
- [`chip?: ChipProps`{lang="ts-type"}](/docs/components/chip)
- `keywords?: string[]`{lang="ts-type"}
- `arguments?: TriggerArgument[]`{lang="ts-type"}
- `after?: 'compose' | 'continue' | 'submit'`{lang="ts-type"}: `'compose'` closes the menu, `'continue'` keeps it open for the same trigger, `'submit'` asks the editor to send. Defaults to `'compose'`{lang="ts-type"}.
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, itemIcon?: ClassNameValue, itemLeadingAvatar?: ClassNameValue, itemLeadingChip?: ClassNameValue, itemWrapper?: ClassNameValue, itemLabel?: ClassNameValue, itemDescription?: ClassNameValue, itemTrailing?: ClassNameValue }`{lang="ts-type"}

An item with `type: 'group'` holds `items` under a `label`, and an item with `type: 'separator'` divides them.

### Content

Use the `content` prop to control how the menu is positioned relative to the caret. Defaults to `{ side: 'bottom', align: 'start', sideOffset: 8, collisionPadding: 8 }`{lang="ts-type"}.

### Color

Use the `color` prop to change the ring color when the TriggerMenu is focused.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  color: neutral
  highlight: true
  aria-label: 'Message'
---
::

### Variant

Use the `variant` prop to change the variant of the TriggerMenu.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  variant: subtle
  aria-label: 'Message'
---
::

### Size

Use the `size` prop to change the size of the TriggerMenu and its items.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  size: xl
  aria-label: 'Message'
---
::

### Icon

Use the `icon` prop to show an [Icon](/docs/components/icon) inside the TriggerMenu.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  icon: 'i-lucide-at-sign'
  aria-label: 'Message'
---
::

### Disabled

Use the `disabled` prop to disable the TriggerMenu.

::component-code
---
ignore:
  - triggers
  - aria-label
external:
  - triggers
props:
  triggers: []
  disabled: true
  aria-label: 'Message'
---
::

### Auto Resize

Use the `auto-resize` prop to grow and shrink the TriggerMenu with its text. It never gets shorter than `rows`.

::component-code
---
ignore:
  - triggers
  - defaultValue
  - aria-label
external:
  - triggers
props:
  triggers: []
  defaultValue: 'This is a long text that will resize the height of the TriggerMenu.'
  autoResize: true
  aria-label: 'Message'
---
::

Use the `maxrows` prop to set the maximum number of rows. Past it, the TriggerMenu scrolls.

::component-code
---
ignore:
  - triggers
  - defaultValue
  - aria-label
external:
  - triggers
props:
  triggers: []
  defaultValue: 'This is a long text that will resize the height of the TriggerMenu with a maximum of 4 rows.'
  maxrows: 4
  autoResize: true
  aria-label: 'Message'
---
::

## Examples

### Load items as you type

Pass a function as the `items` of a trigger to load them from the query. It gets an `AbortSignal` that aborts once the query changes. Loaded items aren't filtered again, and the `#empty` slot says what is loading or missing.

::component-example
---
name: 'trigger-menu-load-example'
---
::

### With commands and arguments

A trigger with `boundary: 'start'` matches only at the start of the text. An item with `arguments` asks for each one in order: the hint at the caret shows what is left, :kbd{value="Tab"} accepts the highlighted suggestion and moves to the next argument, and :kbd{value="Enter"} finishes once only optional arguments remain.

::component-example
---
name: 'trigger-menu-commands-example'
---
::

### With change events

Use `@select` to know what was inserted, and `@query-change` to follow the text after the trigger. Call `details.preventDefault()` in `@select` to insert something else, or nothing.

::component-example
---
name: 'trigger-menu-events-example'
---
::

### With pending selections

`@select` is the `onSelect` prop, a function: return a Promise from it for work that takes time, like creating a link. Where the editor takes tokens, the token is inserted at once as pending, updated with what the Promise resolves to and removed if it rejects. The menu closes either way.

Screen readers hear the `pending-announcement` prop once a selection has been pending for a second. It defaults to the `triggerMenu.pending` string of the locale.

```vue
<script setup lang="ts">
async function onSelect(value: string) {
  await $fetch('/api/mentions', { method: 'POST', body: { value } })
}
</script>

<template>
  <UTriggerMenu :triggers="triggers" pending-announcement="Mentioning…" aria-label="Message" @select="onSelect" />
</template>
```

### With a controller

Use `createTriggerMenuController()` to open or close the menu from outside.

::component-example
---
name: 'trigger-menu-controller-example'
---
::

## API

### Props

:component-props

::callout{icon="i-lucide-info" color="neutral"}
This component also supports all native `<textarea>` HTML attributes. They land on the textarea, and `class` lands on the box around it.
::

### Slots

:component-slots

### Emits

:component-emits

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `textareaRef`{lang="ts-type"} | `Ref<HTMLTextAreaElement \| undefined>`{lang="ts-type"} |
| `listRef`{lang="ts-type"} | `Ref<HTMLElement \| undefined>`{lang="ts-type"} |

### Keyboard

| Key | Does |
| --- | ---- |
| :kbd{value="ArrowDown"} :kbd{value="ArrowUp"} | Moves the highlight while the menu is open, the caret stays in the textarea |
| :kbd{value="Enter"} | Chooses the highlighted item. In a command's arguments, finishes once only optional ones are left |
| :kbd{value="Tab"} | Chooses the highlighted item, or accepts an argument and moves to the next |
| :kbd{value="Escape"} | Closes the menu, so typing on doesn't reopen it |
| :kbd{value="Control"} :kbd{value="Space"} | Reopens a closed match with the caret in it, `shortcut` changes the key |
| :kbd{value="Backspace"} | Past an argument's start, goes back to the previous argument |

## Theme

The parts follow UI SDK's TriggerMenu: each one has a `data-slot` like `trigger-menu-input` or `trigger-menu-item`, and shows its state through data attributes such as `data-open`, `data-highlighted` and `data-disabled`. The content has `data-starting-style` and `data-ending-style` while it opens and closes, which the theme transitions from.

:component-theme

## Changelog

:component-changelog
