<script setup lang="ts">
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref(['Backlog'])
const refused = ref<string>()
</script>

<template>
  <div class="flex items-center gap-2">
    <USelect
      v-model="value"
      :items="items"
      aria-label="Status"
      multiple
      :dismissible="false"
      class="w-48"
      @dismiss-attempt="({ reason }) => refused = reason"
    >
      <template #content-bottom>
        <p class="px-3 py-2 border-t border-default text-xs text-muted">
          Press the trigger to close.
        </p>
      </template>
    </USelect>

    <span v-if="refused" class="text-sm text-muted">Refused: {{ refused }}</span>
  </div>
</template>
