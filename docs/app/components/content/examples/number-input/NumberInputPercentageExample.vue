<script setup lang="ts">
const value = ref(0.05)
</script>

<template>
  <UNumberInput
    v-model="value"
    :step="0.01"
    :format="{
      style: 'percent'
    }"
  />
</template>
