<script setup lang="ts">
const items = ref(['Bug', 'Feature', 'Documentation', 'Design', 'Performance', 'Security', 'Testing'])
const value = ref(['Bug', 'Design'])
</script>

<template>
  <UCombobox
    v-model="value"
    multiple
    :max-selected="3"
    :items="items"
    placeholder="Up to 3 labels"
    aria-label="Labels"
    class="w-72"
  >
    <template #item-trailing="{ maxReached }">
      <span v-if="maxReached" class="text-xs text-muted">Limit reached</span>
    </template>
  </UCombobox>
</template>
