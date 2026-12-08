<script setup lang="ts">
import type { ToggleGroupItem } from '@nuxt/ui'

const items: ToggleGroupItem[] = [{
  'value': 'bold',
  'icon': 'i-lucide-bold',
  'aria-label': 'Toggle bold'
}, {
  'value': 'italic',
  'icon': 'i-lucide-italic',
  'aria-label': 'Toggle italic'
}, {
  'value': 'underline',
  'icon': 'i-lucide-underline',
  'aria-label': 'Toggle underline'
}]

const marks = ref(['bold'])

// Two marks at most
function onValueChange(value: string[], details: { cancel: () => void }) {
  if (value.length > 2) {
    details.cancel()
  }
}
</script>

<template>
  <div class="flex items-center gap-4">
    <UToggleGroup v-model="marks" multiple :items="items" @value-change="onValueChange" />

    <span class="text-sm text-muted">{{ marks.join(', ') || 'None' }}</span>
  </div>
</template>
