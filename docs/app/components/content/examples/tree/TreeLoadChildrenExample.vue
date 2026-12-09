<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const items = shallowRef<TreeItem[]>([
  { value: 'users', label: 'users', icon: 'i-lucide-table', children: [] },
  { value: 'posts', label: 'posts', icon: 'i-lucide-table', children: [] },
  { value: 'archive', label: 'archive', icon: 'i-lucide-archive', children: [] }
])

let failed = false

async function loadChildren(value: string, { signal }: { signal: AbortSignal }) {
  await new Promise(resolve => setTimeout(resolve, 800))
  signal.throwIfAborted()

  // The archive fails once, expand it again to retry
  if (value === 'archive' && !failed) {
    failed = true
    throw new Error('Could not load the archive.')
  }

  items.value = items.value.map(item => item.value === value
    ? { ...item, children: ['id', 'name', 'created_at'].map(column => ({ value: `${value}.${column}`, label: column, icon: 'i-lucide-columns-3' })) }
    : item
  )
}
</script>

<template>
  <UTree :items="items" :load-children="loadChildren" aria-label="Database" />
</template>
