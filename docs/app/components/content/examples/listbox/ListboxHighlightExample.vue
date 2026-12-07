<script setup lang="ts">
import type { ListboxEmits } from '@nuxt/ui'

const items = Array.from({ length: 27 }, (_, index) => {
  const offset = index - 12
  return { value: `utc${offset}`, label: `UTC${offset < 0 ? '−' : '+'}${String(Math.abs(offset)).padStart(2, '0')}:00` }
})

const focused = ref<string>()

type Details = ListboxEmits<typeof items, false>['highlight'][1]

function onHighlight(value: string | null, details: Details) {
  focused.value = value ? `${items[details.index]!.label} (${details.index + 1} of ${items.length})` : undefined
}
</script>

<template>
  <div class="flex flex-col gap-2 w-48">
    <UListbox :items="items" default-value="utc9" aria-label="Time zone" @highlight="onHighlight" />

    <span v-if="focused" class="text-sm text-muted">{{ focused }}</span>
  </div>
</template>
