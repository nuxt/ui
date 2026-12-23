<script lang="ts">
import type { TriggerBoundary } from '@ui-sdk/vue/trigger-menu'
import type { Editor } from '@tiptap/vue-3'
import type { TriggerMenuProps } from './TriggerMenu.vue'

export interface EditorEmojiMenuItem {
  name: string
  emoji?: string
  shortcodes: string[]
  tags: string[]
  group?: string
  fallbackImage?: string
  [key: string]: any
}

export interface EditorEmojiMenuProps<T extends EditorEmojiMenuItem = EditorEmojiMenuItem> extends Pick<TriggerMenuProps, 'content' | 'size' | 'autoHighlight' | 'loop' | 'container' | 'class' | 'ui'> {
  editor?: Editor
  /**
   * The text that opens the menu.
   * @defaultValue ':'
   */
  char?: string
  /**
   * Where the trigger may start: `'start'` of the text, of a `'line'`, of a `'word'`, or `'anywhere'`, mid-word too.
   * @defaultValue 'word'
   */
  boundary?: TriggerBoundary
  /** The emojis. The query matches their name, shortcodes and tags. */
  items?: T[]
}
</script>

<script setup lang="ts" generic="T extends EditorEmojiMenuItem">
import { computed, toRef } from 'vue'
import { TriggerMenuItemIcon } from '@ui-sdk/vue/trigger-menu'
import { useEditorMenu } from '../composables/useEditorMenu'
import { useForwardAssignedProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import UTriggerMenu from './TriggerMenu.vue'

const props = withDefaults(defineProps<EditorEmojiMenuProps<T>>(), {
  char: ':'
})

const { t } = useLocale()

const adapter = useEditorMenu(toRef(() => props.editor))

// Only the options set on the menu, so an absent `autoHighlight` or `loop` keeps UI SDK's default
const rootProps = useForwardAssignedProps(computed(() => ({ content: props.content, size: props.size, autoHighlight: props.autoHighlight, loop: props.loop, container: props.container })))

// Choosing an emoji puts the emoji itself in place of the trigger and the query. A custom emoji has no character:
// it becomes an `emoji` node by name, which Tiptap's Emoji extension renders, or its `:shortcode:` without the extension.
// An emoji set holds about 1900 items, so the menu shows the first 42 matches
const triggers = computed(() => [{
  char: props.char,
  boundary: props.boundary,
  type: 'emoji',
  maxVisible: 42,
  items: (props.items ?? []).map(item => ({
    value: item.name,
    label: item.name,
    keywords: [...item.shortcodes, ...item.tags],
    emoji: item.emoji,
    shortcode: item.shortcodes[0] || item.name
  })),
  insert: (item: { value: string, emoji?: string, shortcode: string }) => item.emoji || { type: 'emoji', value: item.value, label: `:${item.shortcode}:`, data: { name: item.value } }
}])
</script>

<template>
  <UTriggerMenu
    v-if="adapter"
    :editor="adapter"
    :triggers="triggers"
    v-bind="rootProps"
    :aria-label="t('editorEmojiMenu.label')"
    :class="props.class"
    :ui="props.ui"
  >
    <template #item-leading="{ item }">
      <TriggerMenuItemIcon>
        {{ item.emoji || item.shortcode }}
      </TriggerMenuItemIcon>
    </template>
  </UTriggerMenu>
</template>
