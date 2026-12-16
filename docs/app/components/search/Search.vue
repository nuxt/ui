<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

defineProps<{
  navigation?: ContentNavigationItem[]
}>()

const { status, search, init } = useSearchCollection('docs', {
  immediate: false,
  ignoredTags: ['style']
})

const { links, items, query } = useSearch()
const { open } = useContentSearch()
const { track } = useAnalytics()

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

watchDebounced(query, (term) => {
  if (term) {
    track('Search Performed', { term })
  }
}, { debounce: 500 })
</script>

<template>
  <UContentSearch
    v-model:query="query"
    :links="links"
    :items="items"
    :navigation="navigation"
    :search="search"
    :search-status="status"
    :transition="false"
    :content="{ keepMounted: opened }"
  />
</template>
