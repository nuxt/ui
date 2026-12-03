<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const items: MenuItem[] = ['Open', 'Rename', 'Duplicate', { type: 'separator' }, { label: 'Delete', destructive: true }]
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }">
    <UButton icon="i-lucide-ellipsis" color="neutral" variant="outline" aria-label="Actions" />

    <template #context>
      <div tabindex="0" class="flex items-center justify-center rounded-md border border-dashed border-strong text-sm h-24 w-56">
        Or right click here
      </div>
    </template>
  </UMenu>
</template>
