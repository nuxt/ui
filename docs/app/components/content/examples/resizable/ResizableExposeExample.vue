<script setup lang="ts">
import type { ResizableItem } from '@nuxt/ui'

const card = 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'

const resizable = useTemplateRef('resizable')

const items: ResizableItem[] = [
  { id: 'expose-files', slot: 'files', defaultSize: 30, minSize: 20, collapsible: true, class: card, handle: { 'aria-label': 'Resize files' } },
  { id: 'expose-editor', slot: 'editor', minSize: 30, class: card }
]
</script>

<template>
  <div class="flex flex-col gap-4 w-full">
    <div class="flex items-center gap-2">
      <UButton label="Collapse" color="neutral" variant="outline" @click="resizable?.controller.collapse('expose-files')" />
      <UButton label="Expand" color="neutral" variant="outline" @click="resizable?.controller.expand('expose-files')" />
      <UButton label="240px" color="neutral" variant="outline" @click="resizable?.controller.resize('expose-files', '240px')" />
    </div>

    <div class="h-64">
      <UResizable ref="resizable" :items="items">
        <template #files>
          Files
        </template>

        <template #editor>
          Editor
        </template>
      </UResizable>
    </div>
  </div>
</template>
