<script setup lang="ts">
import type { ToolbarItem, SegmentedControlItem } from '@nuxt/ui'

const items: ToolbarItem[] = [{
  icon: 'i-lucide-list-filter',
  label: 'Filter'
}, {
  icon: 'i-lucide-arrow-up-down',
  label: 'Sort'
}, {
  type: 'separator'
}]

const views: SegmentedControlItem[] = [
  { label: 'List', value: 'list', icon: 'i-lucide-list' },
  { label: 'Board', value: 'board', icon: 'i-lucide-columns-3' },
  { label: 'Calendar', value: 'calendar', icon: 'i-lucide-calendar' }
]

const view = ref('list')
</script>

<template>
  <UToolbar :items="items" aria-label="Issues">
    <USegmentedControl v-model="view" :items="views" aria-label="View" />
  </UToolbar>
</template>
