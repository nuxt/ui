<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import type { CommandPaletteGroup, CommandPaletteItem } from '@nuxt/ui'

const props = defineProps<{
  navigation?: ContentNavigationItem[]
}>()

const { status, search, init } = useSearchCollection('docs', {
  immediate: false,
  ignoredTags: ['style']
})

const { links, groups, searchTerm } = useSearch()
const open = useSearchOpen()
const { track } = useAnalytics()
const appConfig = useAppConfig()
const colorMode = useColorMode()

const fuse = {
  resultLimit: 20,
  fuseOptions: {
    includeMatches: true,
    useTokenSearch: false,
    threshold: 0
  }
}

// The index is the SQLite wasm and the whole docs dump, about 850 KB: it
// loads on the first open, not on every page view. The modal mounts on that
// open too and stays mounted from then on, so the search keeps its state.
const opened = ref(false)
watch(open, (value) => {
  if (!value) return

  opened.value = true
  if (status.value === 'idle') {
    init()
  }
}, { immediate: true })

watchDebounced(searchTerm, (term) => {
  if (term) {
    track('Search Performed', { term })
  }
}, { debounce: 500 })

const term = refDebounced(searchTerm, 100)

// Reads `status`, so a query typed while the index loads runs again once it's ready
const results = computedAsync(async () => {
  if (!term.value || status.value !== 'ready') {
    return []
  }

  return search(term.value, { limit: fuse.resultLimit, snippet: { columns: ['content'], around: 20 } })
}, [])

// The page of a result and its sections in the navigation, which only lists the current framework
function findPage(path: string, nodes: ContentNavigationItem[] = props.navigation || [], ancestors: ContentNavigationItem[] = []): { page?: ContentNavigationItem, ancestors: ContentNavigationItem[] } | undefined {
  for (const node of nodes) {
    if (node.path === path) return { page: node, ancestors }
    const found = node.children?.length ? findPage(path, node.children, [...ancestors, node]) : undefined
    if (found) return found
  }
}

const resultItems = computed<CommandPaletteItem[]>(() => results.value.flatMap((result) => {
  // Without navigation, keep every result
  const found = props.navigation?.length ? findPage(result.id.split('#')[0]!) : { page: undefined, ancestors: [] }
  if (!found) return []

  const sections = found.ancestors.length ? found.ancestors : (found.page ? [found.page] : [])
  const prefix = [...new Set([...sections.map(section => section.title), ...result.titles].filter(Boolean))]

  return [{
    label: result.title,
    prefix: prefix.length ? `${prefix.join(' > ')} >` : undefined,
    description: result.snippets?.content || result.content,
    icon: (found.page?.icon || found.ancestors.findLast(section => section.icon)?.icon || (result.level > 1 ? appConfig.ui.icons.hash : appConfig.ui.icons.file)) as string,
    to: result.id
  }]
}))

const themeGroup = computed<CommandPaletteGroup>(() => ({
  id: 'theme',
  label: 'Theme',
  items: (['system', 'light', 'dark'] as const).map(preference => ({
    label: preference[0]!.toUpperCase() + preference.slice(1),
    icon: appConfig.ui.icons[preference],
    active: colorMode.preference === preference,
    onSelect: () => {
      colorMode.preference = preference
    }
  }))
}))

const allGroups = computed<CommandPaletteGroup[]>(() => [
  // Link descriptions sit inline, after the label
  { id: 'links', label: 'Links', items: links.value.map(link => ({ ...link, suffix: link.description, description: undefined })) },
  ...(searchTerm.value ? [{ id: 'search', label: 'Results', slot: 'result' as const, ignoreFilter: true, items: resultItems.value }] : []),
  ...groups.value,
  themeGroup.value
])

function onSelect(item?: CommandPaletteItem) {
  if (item?.disabled) return

  open.value = false
  searchTerm.value = ''
}

defineShortcuts({
  meta_k: {
    usingInput: true,
    handler: () => {
      open.value = !open.value
    }
  }
})
</script>

<template>
  <LazyUModal
    v-if="opened"
    v-model:open="open"
    title="Search"
    :transition="false"
    :unmount-on-hide="false"
    :ui="{ content: 'sm:max-w-3xl h-full sm:h-112' }"
  >
    <template #content>
      <LazyUCommandPalette
        v-model:search-term="searchTerm"
        :groups="allGroups"
        :fuse="fuse"
        :loading="status === 'loading'"
        close
        @update:model-value="onSelect"
        @update:open="open = $event"
      >
        <!-- Snippets wrap matches in `<mark>` around unescaped text: render them as text -->
        <template #result-description="{ item }">
          <template v-for="(part, index) in (item.description as string).split(/<\/?mark>/)" :key="index">
            <mark v-if="index % 2">{{ part }}</mark>
            <template v-else>
              {{ part }}
            </template>
          </template>
        </template>
      </LazyUCommandPalette>
    </template>
  </LazyUModal>
</template>
