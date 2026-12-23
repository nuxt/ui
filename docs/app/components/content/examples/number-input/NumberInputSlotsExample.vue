<script setup lang="ts">
const value = ref(5)
</script>

<template>
  <UNumberInput v-model="value">
    <template #decrement>
      <UButton size="xs" icon="i-lucide-minus" />
    </template>

    <template #increment>
      <UButton size="xs" icon="i-lucide-plus" />
    </template>
  </UNumberInput>
</template>
