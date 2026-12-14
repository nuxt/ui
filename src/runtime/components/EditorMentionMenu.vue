<script lang="ts">
import type { Editor } from '@tiptap/vue-3'
import type { ChangeDetails } from '@ui-sdk/core'
import type { ListFilter, TriggerBoundary, TriggerMenuQueryChangeReason } from '@ui-sdk/vue/trigger-menu'
import type { AvatarProps } from './Avatar.vue'
import type { IconProps } from './Icon.vue'
import type { TriggerMenuProps, TriggerMenuGroup, TriggerMenuSeparator } from './TriggerMenu.vue'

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

export type EditorMentionMenuGroup<T extends EditorMentionMenuItem = EditorMentionMenuItem> = Omit<TriggerMenuGroup, 'items'> & {
  items: T[]
}

export interface EditorMentionMenuProps<T extends EditorMentionMenuItem = EditorMentionMenuItem> extends Pick<TriggerMenuProps, 'content' | 'size' | 'autoHighlight' | 'loop' | 'container' | 'loading' | 'class' | 'ui'> {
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
  /**
   * Whether the query may contain spaces, or up to how many words, like `@Benjamin Canac`.
   * @defaultValue false
   */
  spaces?: boolean | number
  /** The people, or anything to mention, `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: Array<T | EditorMentionMenuGroup<T> | TriggerMenuSeparator>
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
const rootProps = useForwardAssignedProps(computed(() => ({ content: props.content, size: props.size, autoHighlight: props.autoHighlight, loop: props.loop, container: props.container, loading: props.loading })))
// Vue casts an absent `filter` or `spaces` to `false`, which would turn the filter off
const triggerProps = useForwardAssignedProps(computed(() => ({ filter: props.filter, spaces: props.spaces })))

// An item is its id, or its label when it has none
function toItem(item: EditorMentionMenuItem) {
  return { ...item, value: String(item.id ?? item.label) }
}

function toEntry(item: T | EditorMentionMenuGroup<T> | TriggerMenuSeparator) {
  if (item.type === 'group') {
    return { ...item, items: (item as EditorMentionMenuGroup<T>).items.map(toItem) }
  }
  if (item.type === 'separator') {
    return item
  }
  return toItem(item as T)
}

// A mention node: Tiptap's Mention extension reads its `id`, its `label` and the trigger that made it
const triggers = computed(() => [{
  char: props.char,
  boundary: props.boundary,
  type: 'mention',
  ...triggerProps.value,
  items: (props.items ?? []).map(toEntry),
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
