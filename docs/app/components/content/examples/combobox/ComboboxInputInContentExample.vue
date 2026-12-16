<script setup lang="ts">
const items = ref(['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'France', 'Germany', 'Japan', 'Sweden', 'Switzerland'])
const value = ref<string | null>('Japan')
</script>

<template>
  <UCombobox
    v-model="value"
    :input-in-content="{ placeholder: 'Search a country…', icon: 'i-lucide-search' }"
    :items="items"
    placeholder="Select a country"
    aria-label="Country"
    class="w-48"
  />
</template>
