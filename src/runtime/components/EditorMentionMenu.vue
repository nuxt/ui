<script lang="ts">
import type { Editor } from '@tiptap/vue-3'
import type { ChangeDetails } from '@ui-sdk/core'
import type { ListFilter, TriggerBoundary, TriggerMenuQueryChangeReason } from '@ui-sdk/vue/trigger-menu'
import type { AvatarProps } from './Avatar.vue'
import type { IconProps } from './Icon.vue'
import type { TriggerMenuProps } from './TriggerMenu.vue'

export interface EditorMentionMenuItem {
  label: string
  /** The id the mention stands for. Defaults to its label. */
  id?: string | number
  /** More words the query matches. */
  keywords?: string[]
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps
  disabled?: boolean
  class?: any
  [key: string]: any
}

export interface EditorMentionMenuProps<T extends EditorMentionMenuItem = EditorMentionMenuItem> extends Pick<TriggerMenuProps, 'content' | 'size' | 'autoHighlight' | 'loop' | 'container' | 'class' | 'ui'> {
  editor?: Editor
  /**
   * The text that opens the menu.
   * @defaultValue '@'
   */
  char?: string
  /**
   * Where the trigger may start: `'start'` of the text, of a `'line'`, of a `'word'`, or `'anywhere'`, mid-word too.
   * @defaultValue 'word'
   */
  boundary?: TriggerBoundary
  /** The people, or anything to mention. */
  items?: T[]
  /**
   * How typing narrows the items: `'contains'`, `'startsWith'`, a function, or `false` for items a server already filtered.
   * @defaultValue 'contains'
   */
  filter?: ListFilter<string>
}

export interface EditorMentionMenuEmits {
  /** Runs when the text after the trigger changes, to load the items that match it. */
  queryChange: [query: string, details: ChangeDetails<TriggerMenuQueryChangeReason> & { trigger: string, argument?: string }]
}
</script>

<script setup lang="ts" generic="T extends EditorMentionMenuItem">
import { computed, toRef } from 'vue'
import { useEditorMenu } from '../composables/useEditorMenu'
import { useForwardAssignedProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import UTriggerMenu from './TriggerMenu.vue'

const props = withDefaults(defineProps<EditorMentionMenuProps<T>>(), {
  char: '@'
})
const emits = defineEmits<EditorMentionMenuEmits>()

const { t } = useLocale()

const adapter = useEditorMenu(toRef(() => props.editor))

// Only the options set on the menu, so an absent `autoHighlight` or `loop` keeps UI SDK's default
const rootProps = useForwardAssignedProps(computed(() => ({ content: props.content, size: props.size, autoHighlight: props.autoHighlight, loop: props.loop, container: props.container })))

// A mention node: Tiptap's Mention extension reads its `id`, its `label` and the trigger that made it
const triggers = computed(() => [{
  char: props.char,
  boundary: props.boundary,
  type: 'mention',
  filter: props.filter,
  items: (props.items ?? []).map(item => ({ ...item, value: String(item.id ?? item.label) })),
  insert: (item: { value: string, label: string }) => ({ type: 'mention', value: item.value, label: item.label, data: { mentionSuggestionChar: props.char } })
}])
</script>

<template>
  <UTriggerMenu
    v-if="adapter"
    :editor="adapter"
    :triggers="triggers"
    v-bind="rootProps"
    :aria-label="t('editorMentionMenu.label')"
    :class="props.class"
    :ui="props.ui"
    @query-change="(query, details) => emits('queryChange', query, details)"
  />
</template>
