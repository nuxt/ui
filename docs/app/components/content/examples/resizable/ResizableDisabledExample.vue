<script setup lang="ts">
import type { ResizableItem } from '@nuxt/ui'

const card = 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium'

const locked = ref(false)

const items: ResizableItem[] = [
  { slot: 'pinned', minSize: 15, class: card, handle: { 'disabled': true, 'aria-label': 'Resize pinned' } },
  { slot: 'inbox', minSize: 15, class: card, handle: { 'aria-label': 'Resize inbox' } },
  { slot: 'message', minSize: 15, class: card }
]
</script>

<template>
  <div class="flex flex-col gap-4 w-full">
    <USwitch v-model="locked" label="Lock layout" />

    <div class="h-64">
      <UResizable :disabled="locked" :items="items">
        <template #pinned>
          Pinned
        </template>

        <template #inbox>
          Inbox
        </template>

        <template #message>
          Message
        </template>
      </UResizable>
    </div>
  </div>
</template>
