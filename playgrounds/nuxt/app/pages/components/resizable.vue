<script setup lang="ts">
import type { ResizableItem } from '@nuxt/ui'

const card = 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-semibold'

const layout = ref([30, 70])

const items: ResizableItem[] = [
  { id: 'a', slot: 'a', minSize: 20, defaultSize: 30, collapsible: true, collapsedSize: '48px', class: card, handle: { 'aria-label': 'Resize panel A' } },
  { id: 'bc', slot: 'bc', minSize: 20 }
]

const nested: ResizableItem[] = [
  { slot: 'b', minSize: 20, class: card, handle: { 'aria-label': 'Resize panel B' } },
  { slot: 'c', minSize: 20, class: card }
]
</script>

<template>
  <Navbar>
    <span class="text-sm text-muted tabular-nums">{{ layout.map(Math.round).join(' / ') }}</span>
  </Navbar>

  <div class="flex-1 w-full">
    <UResizable v-model:layout="layout" :items="items">
      <template #a="{ collapsed, collapse, expand }">
        <div class="flex flex-col items-center gap-2">
          <UButton
            :icon="collapsed ? 'i-lucide-panel-left-open' : 'i-lucide-panel-left-close'"
            :aria-label="collapsed ? 'Expand panel A' : 'Collapse panel A'"
            color="neutral"
            variant="subtle"
            @click="collapsed ? expand() : collapse()"
          />
          <span v-if="!collapsed">Panel A</span>
        </div>
      </template>

      <template #bc>
        <UResizable orientation="vertical" :items="nested">
          <template #b>
            Panel B
          </template>

          <template #c>
            Panel C
          </template>
        </UResizable>
      </template>
    </UResizable>
  </div>
</template>
