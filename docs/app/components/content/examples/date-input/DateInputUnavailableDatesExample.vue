<script setup lang="ts">
const modelValue = ref('2022-01-10')
</script>

<template>
  <UField label="Delivery date" description="We deliver Monday to Friday.">
    <UDateInput v-model="modelValue" :unavailable="{ weekday: [0, 6] }" />
  </UField>
</template>
