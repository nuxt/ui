<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

const items = [{
  label: 'bug',
  chip: { color: 'error' }
}, {
  label: 'feature',
  chip: { color: 'success' }
}, {
  label: 'enhancement',
  chip: { color: 'info' }
}] satisfies CommandItem[]

const open = ref(false)
const label = ref<string>()

function onAction(value: string) {
  label.value = value
  open.value = false
}
</script>

<template>
  <UPopover v-model:open="open" :content="{ side: 'right', align: 'start' }">
    <UButton
      icon="i-lucide-tag"
      :label="label || 'Add label'"
      color="neutral"
      variant="subtle"
    />

    <template #content>
      <UCommand
        :items="items"
        :input="{ placeholder: 'Search labels...' }"
        @action="onAction"
      />
    </template>
  </UPopover>
</template>
