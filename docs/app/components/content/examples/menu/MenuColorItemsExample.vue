<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const items: MenuItem[] = [{
  label: 'View',
  icon: 'i-lucide-eye'
}, {
  label: 'Copy',
  icon: 'i-lucide-copy'
}, {
  label: 'Archive',
  icon: 'i-lucide-archive',
  color: 'warning'
}, {
  type: 'separator'
}, {
  label: 'Delete',
  icon: 'i-lucide-trash',
  destructive: true
}]
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }">
    <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
  </UMenu>
</template>
