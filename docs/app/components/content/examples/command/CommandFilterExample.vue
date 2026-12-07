<script setup lang="ts">
const items = [
  { label: 'Home' },
  { label: 'Inbox', keywords: ['mail', 'messages'] },
  { label: 'New file' },
  { label: 'New folder' },
  { label: 'Delete', keywords: ['remove', 'trash'] },
  { label: 'Search emoji', keywords: ['smiley', 'face'] },
  { label: 'Keyboard shortcuts', keywords: ['hotkeys'] },
  { label: 'Settings', keywords: ['preferences'] }
]

// Every word of the query must start a word of the label or of a keyword
function words(item: { label: string, keywords?: string[] }, query: string) {
  const text = [item.label, ...(item.keywords || [])].join(' ').toLowerCase().split(/\s+/)
  return query.toLowerCase().split(/\s+/).filter(Boolean).every(word => text.some(part => part.startsWith(word)))
}
</script>

<template>
  <UCommand :items="items" :filter="words" class="flex-1 h-60" />
</template>
