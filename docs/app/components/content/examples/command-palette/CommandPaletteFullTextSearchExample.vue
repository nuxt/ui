<script setup lang="ts">
import type { CommandPaletteGroup } from '@nuxt/ui'

const open = ref(false)
const searchTerm = ref('')
const term = refDebounced(searchTerm, 100)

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
const links: CommandPaletteGroup = {
  id: 'links',
  label: 'Go to',
  items: [
    { label: 'Getting started', icon: 'i-lucide-square-play', to: '/docs/getting-started' },
    { label: 'Components', icon: 'i-lucide-square-code', to: '/docs/components' },
    { label: 'Composables', icon: 'i-lucide-square-function', to: '/docs/composables' }
  ]
}

const groups = computed<CommandPaletteGroup[]>(() => {
  if (!term.value) {
    return [links]
  }

  return [{
    id: 'results',
    slot: 'result' as const,
    ignoreFilter: true,
    items: results.value.map(result => ({
      label: result.title,
      prefix: result.titles.length ? `${result.titles.join(' > ')} >` : undefined,
      description: result.snippets?.content || result.content,
      icon: result.level > 1 ? 'i-lucide-hash' : 'i-lucide-file-text',
      to: result.id
    }))
  }]
})

function onSelect() {
  open.value = false
  searchTerm.value = ''
}
</script>

<template>
  <UModal v-model:open="open" title="Search" :ui="{ content: 'sm:max-w-3xl h-full sm:h-112' }">
    <UButton label="Search..." icon="i-lucide-search" color="neutral" variant="outline" />

    <template #content>
      <UCommandPalette
        v-model:search-term="searchTerm"
        :groups="groups"
        :loading="status === 'loading'"
        close
        @update:model-value="onSelect"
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
      </UCommandPalette>
    </template>
  </UModal>
</template>
