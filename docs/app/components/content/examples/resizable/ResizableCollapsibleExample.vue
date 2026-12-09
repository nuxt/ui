<script setup lang="ts">
import type { ResizableItem } from '@nuxt/ui'

const items: ResizableItem[] = [
  { slot: 'sidebar', minSize: '150px', defaultSize: '250px', collapsible: true, collapsedSize: '48px', class: 'bg-tint border border-default rounded-xl', handle: { 'aria-label': 'Resize sidebar' } },
  { slot: 'main', class: 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium' }
]
</script>

<template>
  <div class="w-full h-96">
    <UResizable :items="items">
      <template #sidebar="{ collapsed, collapse, expand }">
        <div class="flex-1 flex items-center justify-center p-2">
          <UButton
            :icon="collapsed ? 'i-lucide-panel-left-open' : 'i-lucide-panel-left-close'"
            :label="collapsed ? undefined : 'Collapse'"
            :aria-label="collapsed ? 'Expand' : undefined"
            color="neutral"
            variant="subtle"
            @click="collapsed ? expand() : collapse()"
          />
        </div>
      </template>

      <template #main>
        Main
      </template>
    </UResizable>
  </div>
</template>
