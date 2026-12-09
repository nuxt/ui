<script setup lang="ts">
import type { ResizableItem, ResizableLayoutChangeDetails, ResizableLayoutCommitDetails } from '@nuxt/ui'

const card = 'bg-tint border border-default rounded-xl items-center justify-center text-muted font-medium tabular-nums'

const layout = ref([30, 70])
const reason = ref<string>()
const committed = ref<string>()

const items: ResizableItem[] = [
  { slot: 'files', minSize: 20, class: card, handle: { 'aria-label': 'Resize files' } },
  { slot: 'editor', minSize: 20, class: card }
]

function onLayoutChange(_layout: number[], details: ResizableLayoutChangeDetails) {
  reason.value = details.reason
}

function onLayoutCommit(next: number[], details: ResizableLayoutCommitDetails) {
  committed.value = `${next.map(Math.round).join(' / ')} (${details.reason})`
}
</script>

<template>
  <div class="flex flex-col gap-4 w-full">
    <div class="flex items-center gap-2">
      <UButton label="Split evenly" color="neutral" variant="outline" @click="layout = [50, 50]" />
      <UButton label="Reset" color="neutral" variant="outline" @click="layout = [30, 70]" />
      <span class="ms-auto text-sm text-muted">Saved: {{ committed ?? 'nothing yet' }}</span>
    </div>

    <div class="h-64">
      <UResizable v-model:layout="layout" :items="items" @layout-change="onLayoutChange" @layout-commit="onLayoutCommit">
        <template #files>
          Files {{ Math.round(layout[0]!) }}%
        </template>

        <template #editor>
          Editor {{ Math.round(layout[1]!) }}% {{ reason ? `(${reason})` : '' }}
        </template>
      </UResizable>
    </div>
  </div>
</template>
