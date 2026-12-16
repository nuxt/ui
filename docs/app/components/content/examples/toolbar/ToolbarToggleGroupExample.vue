<script setup lang="ts">
import type { ToolbarItem, ToggleGroupItem } from '@nuxt/ui'

const items: ToolbarItem[] = [{
  icon: 'i-lucide-undo',
  tooltip: { text: 'Undo' }
}, {
  icon: 'i-lucide-redo',
  tooltip: { text: 'Redo' }
}, {
  type: 'separator'
}]

const alignItems: ToggleGroupItem[] = [
  { 'value': 'left', 'icon': 'i-lucide-align-left', 'aria-label': 'Align left' },
  { 'value': 'center', 'icon': 'i-lucide-align-center', 'aria-label': 'Align center' },
  { 'value': 'right', 'icon': 'i-lucide-align-right', 'aria-label': 'Align right' }
]

const align = ref(['left'])
</script>

<template>
  <UToolbar :items="items" aria-label="Formatting">
    <UToggleGroup v-model="align" :items="alignItems" aria-label="Alignment" />
  </UToolbar>
</template>
