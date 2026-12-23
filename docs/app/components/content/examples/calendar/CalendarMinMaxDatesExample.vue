<script setup lang="ts">
const modelValue = ref('2023-09-10')
</script>

<template>
  <UCalendar v-model="modelValue" min="2023-09-01" max="2023-09-30" />
</template>
