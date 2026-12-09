<script setup lang="ts">
import type { SegmentedControlItem } from '@nuxt/ui'

const items: SegmentedControlItem<{ count: number }>[] = [
  { label: 'Open', value: 'open', count: 12 },
  { label: 'Closed', value: 'closed', count: 148 }
]
</script>

<template>
  <USegmentedControl :items="items" default-value="open" aria-label="Status">
    <template #trailing="{ item, checked }">
      <UBadge :label="item.count" size="sm" :color="checked ? 'primary' : 'neutral'" variant="soft" />
    </template>
  </USegmentedControl>
</template>
