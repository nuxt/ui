<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { Component, VNode } from 'vue'
import type { ContentNavigationItem } from '../../types/content'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/content/content-search'
import type { ButtonProps } from '../Button.vue'
import type { LinkProps, LinkPropsKeys } from '../Link.vue'
import type { DialogProps } from '../Dialog.vue'
import type { CommandProps, CommandSlots, CommandActionItem, CommandItem } from '../Command.vue'
import type { IconProps } from '../Icon.vue'
import type { ComponentConfig } from '../../types/tv'

type ContentSearch = ComponentConfig<typeof theme, AppConfig, 'contentSearch'>

export interface ContentSearchLink extends Omit<LinkProps, 'custom' | 'ui'> {
  label?: string
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  children?: ContentSearchLink[]
}

export interface ContentSearchFile {
  id: string
  title: string
  titles: string[]
  level: number
  content: string
}

export interface ContentSearchResult extends ContentSearchFile {
  snippets?: {
    title?: string
    content?: string
  }
}

export interface ContentSearchOptions {
  limit?: number
  snippet?: {
    columns?: ('title' | 'content')[]
    around?: number
  }
}

export type ContentSearchStatus = 'idle' | 'loading' | 'ready' | 'error'

export type ContentSearchFn = (query: string, opts?: ContentSearchOptions) => Promise<ContentSearchResult[]>

export type ContentSearchItem = CommandActionItem<{ level?: number }>

export interface ContentSearchProps<T extends ContentSearchLink = ContentSearchLink> extends Pick<DialogProps, 'title' | 'description' | 'backdrop' | 'transition' | 'content' | 'dismissible' | 'fullscreen' | 'modal'>, Pick<CommandProps<CommandItem<{ level?: number }>[]>, 'items' | 'input' | 'status' | 'loading' | 'loadingIcon' | 'closeIcon' | 'back' | 'backIcon' | 'autoHighlight' | 'loop' | 'virtualize' | 'onAction'> {
  /**
   * @defaultValue 'md'
   */
  size?: ContentSearch['variants']['size']
  /**
   * Display a close button in the input (useful when inside a Dialog for example).
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @emits 'update:open'
   * @defaultValue true
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * Keyboard shortcut to open the search, like `mod+k`, where `mod` is Command on Apple platforms and Control elsewhere (used by [`defineShortcuts`](https://ui.nuxt.com/docs/composables/define-shortcuts))
   * @defaultValue 'mod+k'
   */
  shortcut?: string
  /** Links group displayed as the first group in the command palette. */
  links?: T[]
  navigation?: ContentNavigationItem[]
  files?: ContentSearchFile[]
  /**
   * Async search function (e.g. from [`useSearchCollection`](https://content.nuxt.com/docs/utils/use-search-collection)).
   * When provided, ContentSearch calls it on each keystroke and lists its results instead of the navigation.
   * Results are mapped, sanitized, and grouped by navigation internally.
   */
  search?: ContentSearchFn
  /**
   * Status of the async search index (e.g. from `useSearchCollection`).
   * When the status transitions to `'ready'`, the search is automatically re-triggered if there's a pending term.
   */
  searchStatus?: ContentSearchStatus
  /**
   * Delay (in milliseconds) before the search is triggered (debounced).
   * Keeps the input responsive by only running the search after typing settles.
   * Set to `0` to disable.
   * @defaultValue 100
   */
  searchDelay?: number
  /**
   * When `true`, the theme command will be added to the items.
   * @defaultValue true
   */
  colorMode?: boolean
  class?: any
  ui?: ContentSearch['slots'] & CommandProps['ui']
}

export type ContentSearchSlots = CommandSlots & {
  content?(props: { close: () => void }): VNode[]
}

</script>

<script setup lang="ts" generic="T extends ContentSearchLink">
import { computed, onServerPrefetch, shallowRef, useAttrs, useTemplateRef, watch } from 'vue'
import { refDebounced } from '@vueuse/core'
import { fuzzyScore } from '@ui-sdk/vue/text-match'
import { useColorMode, defineShortcuts } from '#imports'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { useForwardProps } from '../../composables/useForwardProps'
import { useContentSearch } from '../../composables/useContentSearch'
import { useLocale } from '../../composables/useLocale'
import { useLazyOverlay } from '../../composables/useLazyOverlay'
import { lazyOverlays, loadOverlay } from '../../utils/lazy-overlay'
import { omit, transformUI } from '../../utils'
import { tv } from '../../utils/tv'

const _props = withDefaults(defineProps<ContentSearchProps<T>>(), {
  shortcut: 'mod+k',
  colorMode: true,
  close: true,
  fullscreen: false,
  searchDelay: 100
})
const slots = defineSlots<ContentSearchSlots>()

const props = useComponentProps<ContentSearchProps<T>>('contentSearch', _props, theme)

const query = defineModel<string>('query', { default: '' })

const { t, locale } = useLocale()
const { open, mapNavigationItems, mapLinks, mapSearchResults, firstLevel } = useContentSearch()
// eslint-disable-next-line vue/no-dupe-keys
const colorMode = useColorMode()
const appConfig = useThemeConfig() as ContentSearch['AppConfig']
const overrides = useComponentOverrides((ui: ContentSearch['AppConfig']['ui']) => ui.contentSearch)

const commandProps = useForwardProps(props, ['size', 'input', 'status', 'loading', 'loadingIcon', 'close', 'closeIcon', 'back', 'backIcon', 'autoHighlight', 'loop', 'virtualize'])
const modalProps = useForwardProps(props, ['backdrop', 'transition', 'content', 'dismissible', 'fullscreen', 'modal'])
const getProxySlots = () => omit(slots, ['content'])

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  fullscreen: props.fullscreen
}))

const attrs = useAttrs()

// Rendered once loaded, not through `defineAsyncComponent`: a Command that mounts a tick after the dialog misses its initial focus
const UCommand = shallowRef<Component>()
const loadCommand = () => import('../Command.vue').then((module) => {
  UCommand.value = module.default
})

const UDialog = lazyOverlays.dialog

const renderModal = useLazyOverlay(() => open.value || (attrs.open !== undefined && attrs.open !== false) || !!props.content?.keepMounted, () => Promise.all([loadOverlay('dialog'), loadCommand()]))

watch(renderModal, (rendered) => {
  if (rendered && !UCommand.value) {
    loadCommand()
  }
}, { immediate: true })

// The server waits for it when the dialog renders there, with `keepMounted`
onServerPrefetch(() => renderModal.value ? loadCommand() : undefined)

const commandRef = useTemplateRef('commandRef')

const debouncedQuery = refDebounced(query, () => props.searchDelay!)

const rawSearchResults = shallowRef<ContentSearchResult[]>([])
const searchResults = computed(() => mapSearchResults(rawSearchResults.value, props.navigation))

let searchRequestId = 0

async function runSearch(term: string) {
  // Always bump the request id, even on the early-return path — otherwise an
  // in-flight prior request could resolve after we clear results and overwrite
  // them again (e.g. user types "foo" then backspaces before "foo" settles).
  const requestId = ++searchRequestId

  if (!props.search || !term) {
    rawSearchResults.value = []
    return
  }
  try {
    const results = await props.search(term, {
      limit: 12,
      snippet: { columns: ['title', 'content'], around: 20 }
    })
    // Discard stale responses: a newer request started before this one resolved.
    if (requestId !== searchRequestId) return
    rawSearchResults.value = results
  } catch (err) {
    if (requestId !== searchRequestId) return
    console.error('[ContentSearch] search failed:', err)
    rawSearchResults.value = []
  }
}

watch(debouncedQuery, runSearch)

watch(() => props.search, () => {
  if (debouncedQuery.value) {
    runSearch(debouncedQuery.value)
  }
})

watch(() => props.searchStatus, (status) => {
  if (status === 'ready' && debouncedQuery.value) {
    runSearch(debouncedQuery.value)
  }
})

const linksGroup = computed<CommandItem<{ level?: number }> | undefined>(() => {
  if (!props.links?.length) {
    return
  }

  return { type: 'group', label: t('contentSearch.links'), items: mapLinks(props.links) }
})

const navigationGroups = computed<CommandItem<{ level?: number }>[]>(() => {
  if (!props.navigation?.length) {
    return []
  }

  if (props.navigation.some(link => !!link.children?.length)) {
    return props.navigation.map(group => ({
      type: 'group',
      label: group.title,
      items: mapNavigationItems(group.children || [], props.files || [])
    }))
  }

  return [{ type: 'group', items: mapNavigationItems(props.navigation, props.files || []) }]
})

const themeGroup = computed<CommandItem | undefined>(() => {
  if (!props.colorMode || colorMode?.forced) {
    return
  }

  return {
    type: 'group',
    label: t('contentSearch.theme'),
    items: (['system', 'light', 'dark'] as const).map(preference => ({
      value: `color-mode-${preference}`,
      label: t(`colorMode.${preference}`),
      icon: appConfig.ui.icons[preference],
      onSelect: () => {
        colorMode.preference = preference
      }
    }))
  }
})

const entries = computed(() => [
  linksGroup.value,
  ...(props.search
    ? (query.value && searchResults.value.length ? [{ type: 'group' as const, label: t('contentSearch.search'), items: searchResults.value }] : [])
    : navigationGroups.value),
  ...(props.items || []),
  themeGroup.value
].filter(item => item !== undefined))

// While the search is empty, the pages and not each of their sections
const emptyItems = computed(() => props.search
  ? undefined
  : [linksGroup.value, ...firstLevel(navigationGroups.value), ...(props.items || []), themeGroup.value].filter(item => item !== undefined))

// The results of `search` are already matched by the server, the other commands are matched here like UI SDK's fuzzy filter does
const searchValues = computed(() => new Set(searchResults.value.map(item => item.value)))

function filter(item: { value: string, label: string, keywords?: string[] }, term: string) {
  if (searchValues.value.has(item.value)) {
    return 1
  }
  return Math.max(...[item.label, ...(item.keywords || [])].map(text => fuzzyScore(text, term)))
}

// A command ran: the dialog closes and the search is cleared for the next time
function onAction(...args: Parameters<NonNullable<ContentSearchProps['onAction']>>) {
  const result = props.onAction?.(...args)
  open.value = false
  query.value = ''
  return result
}

// A page shortcut, so it pauses while a modal is open, the search included: Escape closes it
defineShortcuts(() => ({
  [props.shortcut!]: {
    allowInInput: true,
    description: t('contentSearchButton.label'),
    handler: () => open.value = true
  }
}))

defineExpose({
  commandRef
})
</script>

<template>
  <UDialog
    v-if="renderModal && UCommand"
    v-model:open="open"
    :title="props.title || locale.messages.contentSearch?.title || t('contentSearchButton.label')"
    :description="props.description || locale.messages.contentSearch?.description"
    v-bind="modalProps"
    data-slot="content-search-modal"
    :class="ui.modal({ class: [props.ui?.modal, props.class] })"
  >
    <template #content="contentData">
      <slot name="content" v-bind="contentData">
        <component
          :is="UCommand"
          ref="commandRef"
          v-model:query="query"
          v-bind="commandProps"
          :items="entries"
          :empty-items="emptyItems"
          :filter="props.search ? filter : undefined"
          :ui="transformUI(omit(ui, ['modal']), props.ui)"
          @action="onAction"
          @update:open="open = $event"
        >
          <template v-for="(_, name) in getProxySlots()" #[name]="slotData">
            <slot :name="name" v-bind="(slotData as any)" />
          </template>
        </component>
      </slot>
    </template>
  </UDialog>
</template>
