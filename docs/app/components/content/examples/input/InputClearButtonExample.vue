<script setup lang="ts">
const value = ref('Click to clear')
</script>

<template>
  <UInput
    v-model="value"
    placeholder="Search..."
    trailing-icon="i-lucide-search"
    clear
  />
</template>
