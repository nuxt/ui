<script setup lang="ts">
import type { ResizableItem } from '@nuxt/ui'

const card = 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'

const items: ResizableItem[] = [
  { slot: 'left', minSize: 20, class: card },
  { slot: 'right', minSize: 20 }
]

const nested: ResizableItem[] = [
  { slot: 'top', minSize: 20, class: card },
  { slot: 'bottom', minSize: 20, class: card }
]
</script>

<template>
  <div class="w-full h-96">
    <UResizable :items="items">
      <template #left>
        Left
      </template>

      <template #right>
        <UResizable orientation="vertical" :items="nested">
          <template #top>
            Top
          </template>

          <template #bottom>
            Bottom
          </template>
        </UResizable>
      </template>
    </UResizable>
  </div>
</template>
