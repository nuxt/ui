---
title: EditorEmojiMenu
description: "An emoji picker menu that displays emoji suggestions when typing the : character in the editor."
category: editor
links:
  - label: TriggerMenu
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/trigger-menu
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/EditorEmojiMenu.vue
---

## Usage

The EditorEmojiMenu component displays a menu of emoji suggestions when typing the `:` character in the editor and inserts the selected emoji. It works alongside the `@tiptap/extension-emoji` package to provide emoji support.

::note
It renders a [TriggerMenu](/docs/components/trigger-menu) on the editor, through the `useEditorMenu` composable. It filters items as you type and supports keyboard navigation (arrow keys, enter to select, escape to close).
::

::caution
It must be used inside an [Editor](/docs/components/editor) component's default slot to have access to the editor instance.
::

::component-example
---
elevated: true
collapse: true
name: 'editor-emoji-menu-example'
class: 'p-8'
---
::

::warning
The `@tiptap/extension-emoji` package is not installed by default, you need to install it separately.
::

::callout{icon="i-custom-tiptap" to="https://tiptap.dev/docs/editor/extensions/nodes/emoji" target="_blank"}
Learn more about the Emoji extension in the TipTap documentation.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `name: string`{lang="ts-type"}
- `emoji?: string`{lang="ts-type"}
- `shortcodes: string[]`{lang="ts-type"}
- `tags: string[]`{lang="ts-type"}
- `group?: string`{lang="ts-type"}
- `fallbackImage?: string`{lang="ts-type"}

The query matches the `name`, `shortcodes` and `tags` of an item, and the menu shows the first 42 matches.

An item without `emoji`, like a custom emoji, inserts an `emoji` node by its `name`. The Emoji extension renders it with its `fallbackImage`. Without the extension, it inserts the `:shortcode:` as text.

::component-example
---
elevated: true
collapse: true
name: 'editor-emoji-menu-items-example'
class: 'p-8'
---
::

### Char

Use the `char` prop to change the trigger character. Defaults to `:`{lang="ts-type"}.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorEmojiMenu :editor="editor" :items="items" char=";" />
  </UEditor>
</template>
```

### Boundary

Use the `boundary` prop to choose where the trigger character may start. Defaults to `'word'`{lang="ts-type"}: the start of the text, after a space, a bracket or a quote. Set it to `'anywhere'`{lang="ts-type"} to open the menu right after other characters.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorEmojiMenu
      :editor="editor"
      :items="items"
      boundary="anywhere"
    />
  </UEditor>
</template>
```

### Content

Use the `content` prop to control how the menu is positioned relative to the caret.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorEmojiMenu
      :editor="editor"
      :items="items"
      :content="{
        side: 'top',
        sideOffset: 4
      }"
    />
  </UEditor>
</template>
```

## API

### Props

:component-props

## Theme

The menu is a [TriggerMenu](/docs/components/trigger-menu#theme), so its `ui` prop and `app.config.ui.triggerMenu` take the TriggerMenu theme keys.

## Changelog

:component-changelog
