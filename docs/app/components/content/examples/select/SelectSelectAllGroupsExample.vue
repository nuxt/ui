<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'

const items = ref([
  { type: 'group', label: 'Americas', selectAll: true, items: ['Brazil', 'Canada', 'Mexico'] },
  { type: 'separator' },
  { type: 'group', label: 'Europe', selectAll: { label: 'All of Europe' }, items: ['France', 'Germany', 'Spain'] }
] satisfies SelectItem[])

const value = ref(['Canada'])
</script>

<template>
  <USelect
    v-model="value"
    :items="items"
    aria-label="Countries"
    multiple
    :max-labels="2"
    placeholder="Select countries"
    class="w-56"
  />
</template>
