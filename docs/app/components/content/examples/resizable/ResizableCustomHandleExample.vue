<script setup lang="ts">
import type { ResizableItem } from '@nuxt/ui'

const items: ResizableItem[] = [
  { slot: 'left', minSize: 20, defaultSize: 30, class: 'items-center justify-center text-muted font-medium' },
  { slot: 'right', defaultSize: 70, class: 'items-center justify-center text-muted font-medium' }
]
</script>

<template>
  <div class="w-full h-96">
    <UResizable :items="items" :ui="{ handle: 'data-[orientation=horizontal]:w-px data-[orientation=vertical]:h-px bg-border transition-colors data-hovering:bg-primary data-dragging:bg-primary' }" class="rounded-lg border border-default overflow-hidden">
      <template #left>
        Left
      </template>

      <template #resize-handle>
        <div class="absolute top-1/2 inset-s-1/2 -translate-1/2 rtl:translate-x-1/2 h-6 w-1.5 rounded-full bg-strong group-data-hovering:bg-primary group-data-dragging:bg-primary transition-colors" />
      </template>

      <template #right>
        Right
      </template>
    </UResizable>
  </div>
</template>
