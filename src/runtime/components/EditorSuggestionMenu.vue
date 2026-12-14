<script lang="ts">
import type { Editor } from '@tiptap/vue-3'
import type { IconProps } from './Icon.vue'
import type { TriggerMenuProps, TriggerMenuItem, TriggerMenuItemObject, TriggerMenuGroup, TriggerMenuSeparator } from './TriggerMenu.vue'
import type { EditorItem, EditorCustomHandlers } from '../types/editor'

/** A command: it runs the handler of its `kind` in place of the trigger and the query. */
export type EditorSuggestionMenuCommandItem<H extends EditorCustomHandlers = EditorCustomHandlers> = {
  type?: 'item'
  label: string
  /** Identifies the item. Defaults to its label. */
  value?: string
  /** More words the query matches. */
  keywords?: string[]
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  disabled?: boolean
  class?: any
  [key: string]: any
} & EditorItem<H>

export type EditorSuggestionMenuGroup<H extends EditorCustomHandlers = EditorCustomHandlers> = Omit<TriggerMenuGroup, 'items'> & {
  items: EditorSuggestionMenuCommandItem<H>[]
}

/** A command, a group of commands under a `label`, or a separator. */
export type EditorSuggestionMenuItem<H extends EditorCustomHandlers = EditorCustomHandlers>
  = | EditorSuggestionMenuCommandItem<H>
    | EditorSuggestionMenuGroup<H>
    | TriggerMenuSeparator

export interface EditorSuggestionMenuProps<T extends EditorSuggestionMenuItem = EditorSuggestionMenuItem> extends Pick<TriggerMenuProps, 'content' | 'size' | 'autoHighlight' | 'loop' | 'container' | 'class' | 'ui'> {
  editor?: Editor
  /**
   * The text that opens the menu.
   * @defaultValue '/'
   */
  char?: string
  /**
   * Where the trigger may start: `'start'` of the text, of a `'line'`, of a `'word'`, or `'anywhere'`, mid-word too.
   * @defaultValue 'word'
   */
  boundary?: TriggerBoundary
  /** The commands, `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T[]
}
</script>

<script setup lang="ts" generic="T extends EditorSuggestionMenuItem">
import { computed, inject, toRef } from 'vue'
import { closeHistory } from '@tiptap/pm/history'
import type { TriggerBoundary, TriggerMenuSelectDetails } from '@ui-sdk/vue/trigger-menu'
import { useEditorMenu } from '../composables/useEditorMenu'
import { useForwardAssignedProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { createHandlers } from '../utils/editor'
import UTriggerMenu from './TriggerMenu.vue'

const props = withDefaults(defineProps<EditorSuggestionMenuProps<T>>(), {
  char: '/'
})

const { t } = useLocale()

const handlers = inject('editorHandlers', computed(() => createHandlers()))

const adapter = useEditorMenu(toRef(() => props.editor))

// Only the options set on the menu, so an absent `autoHighlight` or `loop` keeps UI SDK's default
const rootProps = useForwardAssignedProps(computed(() => ({ content: props.content, size: props.size, autoHighlight: props.autoHighlight, loop: props.loop, container: props.container })))

// A command is matched by its label, and is its own value when it has none
function toItem(item: EditorSuggestionMenuCommandItem): TriggerMenuItemObject {
  return { ...item, value: item.value ?? item.label } as TriggerMenuItemObject
}

function toEntry(item: EditorSuggestionMenuItem): TriggerMenuItem {
  if (item.type === 'group') {
    return { ...item, items: item.items.map(toItem) }
  }
  if (item.type === 'separator') {
    return item
  }
  return toItem(item as EditorSuggestionMenuCommandItem)
}

const triggers = computed(() => [{
  char: props.char,
  boundary: props.boundary,
  type: 'suggestion',
  items: (props.items ?? []).map(toEntry)
}])

// The menu runs the item's command in place of the trigger and the query
function onSelect(_value: string, details: Omit<TriggerMenuSelectDetails<string>, 'item'> & { item: any }) {
  details.preventDefault()

  const editor = props.editor
  if (!editor) {
    return
  }

  // A step of its own in the history, so undo brings the trigger and the query back
  editor.chain().focus().command(({ tr }) => {
    closeHistory(tr)
    return true
  }).deleteRange({ from: details.match.start, to: details.match.end }).run()

  const handler = handlers?.value?.[details.item.kind as string]
  handler?.execute(editor, details.item).run()
}
</script>

<template>
  <UTriggerMenu
    v-if="adapter"
    :editor="adapter"
    :triggers="triggers"
    v-bind="rootProps"
    :aria-label="t('editorSuggestionMenu.label')"
    :class="props.class"
    :ui="props.ui"
    @select="onSelect"
  />
</template>
