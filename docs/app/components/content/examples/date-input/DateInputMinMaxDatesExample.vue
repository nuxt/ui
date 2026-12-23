<script setup lang="ts">
const modelValue = ref('2023-09-10')
</script>

<template>
  <UField label="Check-in" description="Any day in September 2023.">
    <UDateInput v-model="modelValue" min="2023-09-01" max="2023-09-30" />
  </UField>
</template>
