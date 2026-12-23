<script setup lang="ts">
const items = ref(['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'France', 'Germany', 'Japan', 'Sweden', 'Switzerland'])
const value = ref(['France', 'Japan', 'Sweden', 'Germany', 'Switzerland'])
</script>

<template>
  <UCombobox
    v-model="value"
    multiple
    chips-overflow
    :items="items"
    aria-label="Countries"
    class="w-72"
  >
    <template #chips-overflow="{ count, labels }">
      <span :title="labels.join(', ')">+{{ count }} more</span>
    </template>

    <template #content-bottom>
      <p class="px-3 py-1.5 text-xs text-muted border-t border-default">
        {{ new Intl.ListFormat('en', { type: 'conjunction' }).format(value) }}
      </p>
    </template>
  </UCombobox>
</template>
