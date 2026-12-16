<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const items: MenuItem[] = [{
  label: 'View',
  icon: 'i-lucide-eye'
}, {
  label: 'Copy',
  icon: 'i-lucide-copy'
}, {
  label: 'Edit',
  icon: 'i-lucide-pencil'
}, {
  type: 'separator'
}, {
  label: 'Delete',
  icon: 'i-lucide-trash',
  destructive: true
}]
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-(--anchor-width)' }">
    <UButton
      label="Open"
      class="w-46"
      color="neutral"
      variant="outline"
      block
      trailing-icon="i-lucide-chevron-down"
    />
  </UMenu>
</template>
