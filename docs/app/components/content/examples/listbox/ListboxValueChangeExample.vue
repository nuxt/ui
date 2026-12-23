<script setup lang="ts">
import type { ListboxEmits } from '@nuxt/ui'

const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref<string | null>('Todo')
const reason = ref<string>()

type Details = ListboxEmits<string[], false>['valueChange'][1]

function onValueChange(next: string | null, details: Details) {
  reason.value = details.reason

  // Keep the value when the change would move it back to the backlog
  if (next === 'Backlog') {
    details.cancel()
  }
}
</script>

<template>
  <div class="flex flex-col gap-2 w-48">
    <UListbox v-model="value" :items="items" aria-label="Status" @value-change="onValueChange" />

    <span v-if="reason" class="text-sm text-muted">{{ reason }}</span>
  </div>
</template>
