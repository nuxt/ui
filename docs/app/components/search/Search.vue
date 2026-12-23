<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import type { CommandItem } from '@nuxt/ui'

const props = defineProps<{
  navigation?: ContentNavigationItem[]
}>()

const { status, search, init } = useSearchCollection('docs', {
  immediate: false,
  ignoredTags: ['style']
})

const { open, links, items, query } = useSearch()
const { track } = useAnalytics()
const appConfig = useAppConfig()
const colorMode = useColorMode()

// The index is the SQLite wasm and the whole docs dump, about 850 KB: it
// loads on the first open, not on every page view. The dialog mounts on that
// open too and stays mounted from then on, so the search keeps its state.
const opened = ref(false)
watch(open, (value) => {
  if (!value) return

  opened.value = true
  if (status.value === 'idle') {
    init()
  }
}, { immediate: true })

watchDebounced(query, (term) => {
  if (term) {
    track('Search Performed', { term })
  }
}, { debounce: 500 })

const term = refDebounced(query, 100)

// Reads `status`, so a query typed while the index loads runs again once it's ready
const results = computedAsync(async () => {
  if (!term.value || status.value !== 'ready') {
    return []
  }

  return search(term.value, { limit: 20, snippet: { columns: ['content'], around: 20 } })
}, [])

// The page of a result and its sections in the navigation, which only lists the current framework
function findPage(path: string, nodes: ContentNavigationItem[] = props.navigation || [], ancestors: ContentNavigationItem[] = []): { page?: ContentNavigationItem, ancestors: ContentNavigationItem[] } | undefined {
  for (const node of nodes) {
    if (node.path === path) return { page: node, ancestors }
    const found = node.children?.length ? findPage(path, node.children, [...ancestors, node]) : undefined
    if (found) return found
  }
}

const resultItems = computed(() => results.value.flatMap((result) => {
  // Without navigation, keep every result
  const found = props.navigation?.length ? findPage(result.id.split('#')[0]!) : { page: undefined, ancestors: [] }
  if (!found) return []

  const sections = found.ancestors.length ? found.ancestors : (found.page ? [found.page] : [])
  const titles = [...new Set([...sections.map(section => section.title), ...result.titles, result.title].filter(Boolean))]

  return [{
    // Sections of different pages share titles, the path tells them apart
    value: result.id,
    label: titles.join(' > '),
    description: result.snippets?.content || result.content,
    icon: (found.page?.icon || found.ancestors.findLast(section => section.icon)?.icon || (result.level > 1 ? appConfig.ui.icons.hash : appConfig.ui.icons.file)) as string,
    slot: 'result' as const,
    to: result.id
  }]
}))

const themeGroup = computed(() => ({
  type: 'group' as const,
  label: 'Theme',
  items: (['system', 'light', 'dark'] as const).map(preference => ({
    value: `color-mode-${preference}`,
    label: preference[0]!.toUpperCase() + preference.slice(1),
    icon: appConfig.ui.icons[preference],
    onSelect: () => {
      colorMode.preference = preference
    }
  }))
}))

const entries = computed<CommandItem[]>(() => [
  { type: 'group', label: 'Links', items: links.value },
  ...(query.value && resultItems.value.length ? [{ type: 'group' as const, label: 'Results', items: resultItems.value }] : []),
  ...items.value,
  themeGroup.value
])

// The results are already matched by the index, the other commands are matched here
const resultValues = computed(() => new Set(resultItems.value.map(item => item.value)))

function filter(item: { value: string, label: string, keywords?: string[] }, term: string) {
  if (resultValues.value.has(item.value)) {
    return true
  }

  const lower = term.toLowerCase()
  return [item.label, ...(item.keywords || [])].some(text => text.toLowerCase().includes(lower))
}

// A command ran: the dialog closes and the search is cleared for the next time
function onAction() {
  open.value = false
  query.value = ''
}

// A page shortcut, so it pauses while the dialog is open: Escape closes it
defineShortcuts({
  'mod+k': () => {
    open.value = true
  }
})
</script>

<template>
  <LazyUDialog
    v-if="opened"
    v-model:open="open"
    title="Search"
    :transition="false"
    :content="{ keepMounted: true }"
    class="sm:max-w-3xl h-full sm:h-112"
  >
    <template #content>
      <UCommand
        v-model:query="query"
        :items="entries"
        :filter="filter"
        :loading="status === 'loading'"
        close
        @action="onAction"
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
      </UCommand>
    </template>
  </LazyUDialog>
</template>
