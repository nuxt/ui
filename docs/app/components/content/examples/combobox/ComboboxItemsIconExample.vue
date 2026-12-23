<script setup lang="ts">
import type { ComboboxItem } from '@nuxt/ui'

const items = ref([
  {
    label: 'Backlog',
    value: 'backlog',
    icon: 'i-lucide-circle-help'
  },
  {
    label: 'Todo',
    value: 'todo',
    icon: 'i-lucide-circle-plus'
  },
  {
    label: 'In Progress',
    value: 'in_progress',
    icon: 'i-lucide-circle-arrow-up'
  },
  {
    label: 'Done',
    value: 'done',
    icon: 'i-lucide-circle-check'
  }
] satisfies ComboboxItem[])

const value = ref<string | null>('backlog')
</script>

<template>
  <UCombobox v-model="value" value-icon :items="items" aria-label="Status" />
</template>
