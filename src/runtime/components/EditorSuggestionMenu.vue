<script lang="ts">
import type { Editor } from '@tiptap/vue-3'
import type { IconProps } from './Icon.vue'
import type { TriggerMenuProps, TriggerMenuItem, TriggerMenuItemObject } from './TriggerMenu.vue'
import type { EditorItem, EditorCustomHandlers } from '../types/editor'

type EditorSuggestionMenuLabelItem = {
  type: 'label'
  label: string
  class?: any
  [key: string]: any
}

type EditorSuggestionMenuSeparatorItem = {
  type: 'separator'
  class?: any
  [key: string]: any
}

type EditorSuggestionMenuActionItem<H extends EditorCustomHandlers = EditorCustomHandlers> = {
  type?: never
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

export type EditorSuggestionMenuItem<H extends EditorCustomHandlers = EditorCustomHandlers>
  = | EditorSuggestionMenuLabelItem
    | EditorSuggestionMenuSeparatorItem
    | EditorSuggestionMenuActionItem<H>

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
  /** The items, in groups when it's an array of arrays. A `label` item names its group. */
  items?: T[] | T[][]
}
</script>

<script setup lang="ts" generic="T extends EditorSuggestionMenuItem">
import { computed, inject, toRef } from 'vue'
import type { TriggerBoundary, TriggerMenuSelectDetails } from '@ui-sdk/vue/trigger-menu'
import { useEditorMenu } from '../composables/useEditorMenu'
import { useForwardAssignedProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { createHandlers } from '../utils/editor'
import { isArrayOfArray } from '../utils'
import UTriggerMenu from './TriggerMenu.vue'

const props = withDefaults(defineProps<EditorSuggestionMenuProps<T>>(), {
  char: '/'
})

const { t } = useLocale()

const handlers = inject('editorHandlers', computed(() => createHandlers()))

const adapter = useEditorMenu(toRef(() => props.editor))

// Only the options set on the menu, so an absent `autoHighlight` or `loop` keeps UI SDK's default
const rootProps = useForwardAssignedProps(computed(() => ({ content: props.content, size: props.size, autoHighlight: props.autoHighlight, loop: props.loop, container: props.container })))

// A list of groups, each named by its `label` item: a `separator` item splits it
function toEntries(items: EditorSuggestionMenuItem[][]): TriggerMenuItem[] {
  return items.flatMap((group) => {
    const entries: TriggerMenuItem[] = []
    let current: { type: 'group', label?: string, items: TriggerMenuItemObject[], class?: any } | undefined

    for (const item of group) {
      if (item.type === 'label') {
        current = { type: 'group', label: item.label, items: [], class: item.class }
        entries.push(current)
      } else if (item.type === 'separator') {
        current = undefined
        entries.push({ type: 'separator', class: item.class })
      } else {
        if (!current) {
          current = { type: 'group', items: [] }
          entries.push(current)
        }
        current.items.push({ ...item, value: item.value ?? item.label } as TriggerMenuItemObject)
      }
    }

    return entries
  })
}

const triggers = computed(() => [{
  char: props.char,
  boundary: props.boundary,
  type: 'suggestion',
  items: toEntries(props.items?.length ? (isArrayOfArray(props.items) ? props.items : [props.items]) as EditorSuggestionMenuItem[][] : [])
}])

// The menu runs the item's command in place of the trigger and the query
function onSelect(_value: string, details: Omit<TriggerMenuSelectDetails<string>, 'item'> & { item: any }) {
  details.preventDefault()

  const editor = props.editor
  if (!editor) {
    return
  }

  editor.chain().focus().deleteRange({ from: details.match.start, to: details.match.end }).run()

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
