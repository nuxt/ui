<script setup lang="ts">
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem, SegmentedControlIcon, SegmentedControlLabel } from '@nuxt/ui/segmented-control'

const views = [
  { value: 'list', label: 'List', icon: 'i-lucide-list' },
  { value: 'grid', label: 'Grid', icon: 'i-lucide-layout-grid' },
  { value: 'board', label: 'Board', icon: 'i-lucide-kanban' }
]
</script>

<template>
  <SegmentedControl default-value="grid" aria-label="View">
    <SegmentedControlIndicator follow-hover />

    <SegmentedControlItem v-for="view in views" :key="view.value" v-slot="{ state }" :value="view.value" :aria-label="view.label">
      <SegmentedControlIcon :name="view.icon" />
      <SegmentedControlLabel v-if="state.checked">
        {{ view.label }}
      </SegmentedControlLabel>
    </SegmentedControlItem>
  </SegmentedControl>
</template>
