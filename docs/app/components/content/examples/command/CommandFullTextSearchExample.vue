<script setup lang="ts">
const open = ref(false)
const query = ref('')
const term = refDebounced(query, 100)

const { search, status, init } = useSearchCollection('docs', {
  immediate: false,
  ignoredTags: ['style']
})

// Load the index on the first open, and again on the next one if it failed
watch(open, (value) => {
  if (value && (status.value === 'idle' || status.value === 'error')) {
    init().catch(() => {})
  }
})

// Reads `status`, so a query typed while the index loads runs again once it's ready
const results = computedAsync(async () => {
  if (!term.value || status.value !== 'ready') {
    return []
  }

  return search(term.value, { limit: 12, snippet: { columns: ['content'], around: 20 } }).catch(() => [])
}, [])

// Before the first query, show where to start instead of an empty list
const links = [{
  type: 'group' as const,
  label: 'Go to',
  items: [
    { label: 'Getting started', icon: 'i-lucide-square-play', to: '/docs/getting-started' },
    { label: 'Components', icon: 'i-lucide-square-code', to: '/docs/components' },
    { label: 'Composables', icon: 'i-lucide-square-function', to: '/docs/composables' }
  ]
}]

const items = computed(() => results.value.map(result => ({
  // Sections of different pages share titles, the path tells them apart
  value: result.id,
  label: [...result.titles, result.title].join(' > '),
  description: result.snippets?.content || result.content,
  icon: result.level > 1 ? 'i-lucide-hash' : 'i-lucide-file-text',
  slot: 'result' as const,
  to: result.id
})))

function onAction() {
  open.value = false
  query.value = ''
}
</script>

<template>
  <UDialog v-model:open="open" title="Search" class="sm:max-w-3xl h-full sm:h-112">
    <UButton label="Search..." icon="i-lucide-search" color="neutral" variant="outline" />

    <template #content>
      <UCommand
        v-model:query="query"
        :items="items"
        :empty-items="links"
        :filter="false"
        :loading="status === 'loading'"
        close
        @action="onAction"
        @update:open="open = $event"
      >
        <template #result-description="{ item }">
          <template v-for="(part, index) in item.description?.split(/<\/?mark>/)" :key="index">
            <mark v-if="index % 2">{{ part }}</mark>
            <template v-else>
              {{ part }}
            </template>
          </template>
        </template>
      </UCommand>
    </template>
  </UDialog>
</template>
