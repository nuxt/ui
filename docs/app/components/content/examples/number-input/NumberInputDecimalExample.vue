<script setup lang="ts">
const value = ref(5)
</script>

<template>
  <UNumberInput
    v-model="value"
    :format="{
      signDisplay: 'exceptZero',
      minimumFractionDigits: 1
    }"
  />
</template>
