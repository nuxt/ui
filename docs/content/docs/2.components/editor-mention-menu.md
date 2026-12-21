---
title: EditorMentionMenu
description: A mention menu that displays user suggestions when typing a trigger character in the editor.
category: editor
links:
  - label: TriggerMenu
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/trigger-menu
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/EditorMentionMenu.vue
---

## Usage

The EditorMentionMenu component displays a menu of user suggestions when typing a trigger character (defaults to `@`) in the editor and inserts the selected mention using the `@tiptap/extension-mention` package. The trigger character is also used as the prefix when rendering the inserted mention.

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
name: 'editor-mention-menu-example'
class: 'p-8'
---
::

::callout{icon="i-custom-tiptap" to="https://tiptap.dev/docs/editor/extensions/nodes/mention" target="_blank"}
Learn more about the Mention extension in the TipTap documentation.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `label: string`{lang="ts-type"}
- `id?: string | number`{lang="ts-type"}
- `keywords?: string[]`{lang="ts-type"}
- `avatar?: AvatarProps`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- `disabled?: boolean`{lang="ts-type"}

An item with `type: 'group'` holds `items` under a `label`, and an item with `type: 'separator'` divides them.

::component-example
---
elevated: true
collapse: true
name: 'editor-mention-menu-items-example'
class: 'p-8'
---
::

::note
The inserted mention node gets the `id` of the item, or its `label` when it has none.
::

### Char

Use the `char` prop to change the trigger character. Defaults to `@`{lang="ts-type"}. The trigger character is also used as the prefix when rendering the inserted mention (like `#channel` instead of `@channel`).

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorMentionMenu :editor="editor" :items="channels" char="#" />
  </UEditor>
</template>
```

::note
You can use multiple `EditorMentionMenu` components on the same editor with different `char` props to support different mention types.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorMentionMenu :editor="editor" :items="users" />
    <UEditorMentionMenu :editor="editor" :items="tags" char="#" />
  </UEditor>
</template>
```
::

### Boundary

Use the `boundary` prop to choose where the trigger character may start. Defaults to `'word'`{lang="ts-type"}: the start of the text, after a space, a bracket or a quote. Set it to `'anywhere'`{lang="ts-type"} to open the menu right after other characters.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorMentionMenu
      :editor="editor"
      :items="items"
      char="#"
      boundary="anywhere"
    />
  </UEditor>
</template>
```

### Spaces

Use the `spaces` prop to let the query contain spaces, so `@Benjamin Canac` keeps the menu open. Set it to a number to allow up to that many words. Defaults to `false`{lang="ts-type"}.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorMentionMenu :editor="editor" :items="items" :spaces="1" />
  </UEditor>
</template>
```

### Content

Use the `content` prop to control how the menu is positioned relative to the caret.

```vue
<template>
  <UEditor v-slot="{ editor }">
    <UEditorMentionMenu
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

## Examples

### Load items as you type

Set the `filter` prop to `false` when a server already filters the items, and listen to `@query-change` to fetch the ones that match the text after the trigger character. Set the `loading` prop while the request runs, so screen readers hear that results are loading.

::component-example
---
elevated: true
collapse: true
name: 'editor-mention-menu-query-example'
class: 'p-8'
---
::

::note
This example uses [`refDebounced`](https://vueuse.org/shared/refDebounced/) to debounce the API calls.
::

## API

### Props

:component-props

### Emits

:component-emits

## Theme

The menu is a [TriggerMenu](/docs/components/trigger-menu#theme), so its `ui` prop and `app.config.ui.triggerMenu` take the TriggerMenu theme keys.

## Changelog

:component-changelog
