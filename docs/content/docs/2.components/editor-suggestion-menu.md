---
title: EditorSuggestionMenu
description: A command menu that displays formatting and action suggestions when typing the / character in the editor.
category: editor
links:
  - label: TriggerMenu
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/trigger-menu
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/EditorSuggestionMenu.vue
---

## Usage

The EditorSuggestionMenu component displays a menu of formatting and action suggestions when typing a trigger character in the editor and executes the corresponding [handler](/docs/components/editor#handlers) when an item is selected.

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
name: 'editor-suggestion-menu-example'
class: 'p-8'
---
::

### Items

Use the `items` prop as an array of objects with the following properties:

- [`kind?: "textAlign" | "heading" | "link" | "image" | "blockquote" | "bulletList" | "orderedList" | "taskList" | "codeBlock" | "horizontalRule" | "paragraph" | "clearFormatting" | "duplicate" | "delete" | "moveUp" | "moveDown" | "suggestion" | "mention" | "emoji"`{lang="ts-type"}](/docs/components/editor#handlers)
- `label: string`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- `keywords?: string[]`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `disabled?: boolean`{lang="ts-type"}
- `class?: any`{lang="ts-type"}

An item with `type: 'group'` holds `items` under a `label`, and an item with `type: 'separator'` divides them.

::component-example
---
elevated: true
collapse: true
name: 'editor-suggestion-menu-items-example'
class: 'p-8'
---
::

::tip
Use groups with a `label` for section headers and `type: 'separator'` for visual dividers to organize commands into logical groups for better discoverability. The label names the group for screen readers.
::

### Char

Use the `char` prop to change the trigger character. Defaults to `/`{lang="ts-type"}.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorSuggestionMenu :editor="editor" :items="items" char=">" />
  </UEditor>
</template>
```

### Boundary

Use the `boundary` prop to choose where the trigger character may start. Defaults to `'word'`{lang="ts-type"}: the start of the text, after a space, a bracket or a quote. Set it to `'anywhere'`{lang="ts-type"} to open the menu right after other characters.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorSuggestionMenu
      :editor="editor"
      :items="items"
      char=":"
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
    <UEditorSuggestionMenu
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
