<script setup lang="ts">
const items = Array.from({ length: 10000 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))
const value = ref<string | null>(null)
</script>

<template>
  <UListbox
    v-model="value"
    :items="items"
    virtualize
    aria-label="Items"
    class="w-48"
  />
</template>
