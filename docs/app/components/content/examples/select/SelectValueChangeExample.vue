<script setup lang="ts">
import type { SelectEmits } from '@nuxt/ui'

const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref<string | null>('Todo')
const reason = ref<string>()

type Details = SelectEmits<string[], false>['valueChange'][1]

function onValueChange(next: string | null, details: Details) {
  reason.value = details.reason

  // Keep the value when the change would move it back to the backlog
  if (next === 'Backlog') {
    details.cancel()
  }
}
</script>

<template>
  <div class="flex items-center gap-2">
    <USelect
      v-model="value"
      :items="items"
      aria-label="Status"
      clear
      class="w-48"
      @value-change="onValueChange"
    />

    <span v-if="reason" class="text-sm text-muted">{{ reason }}</span>
  </div>
</template>
