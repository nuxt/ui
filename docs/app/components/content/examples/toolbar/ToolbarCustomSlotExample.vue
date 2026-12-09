<script setup lang="ts">
import type { ToolbarItem } from '@nuxt/ui'

const items = [{
  icon: 'i-lucide-message-square',
  label: 'Comments',
  slot: 'comments' as const
}, {
  type: 'separator' as const
}, {
  icon: 'i-lucide-share',
  label: 'Share'
}] satisfies ToolbarItem[]

const count = ref(3)
</script>

<template>
  <UToolbar :items="items" aria-label="Document">
    <template #comments="{ item }">
      <UButton :icon="item.icon" :label="item.label" color="neutral" variant="ghost" @click="count = 0">
        <template #trailing>
          <UBadge v-if="count" :label="count" size="sm" />
        </template>
      </UButton>
    </template>
  </UToolbar>
</template>
