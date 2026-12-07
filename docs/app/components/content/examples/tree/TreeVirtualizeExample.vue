<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const items: TreeItem[] = Array.from({ length: 1000 }, (_, i) => ({
  value: `folder-${i + 1}`,
  label: `Folder ${i + 1}`,
  children: [
    { value: `folder-${i + 1}/file-1`, label: `File ${i + 1}-1`, icon: 'i-lucide-file' },
    { value: `folder-${i + 1}/file-2`, label: `File ${i + 1}-2`, icon: 'i-lucide-file' }
  ]
}))
</script>

<template>
  <UTree virtualize :items="items" aria-label="Folders" class="h-80" />
</template>
