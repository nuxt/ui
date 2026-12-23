<script setup lang="ts">
const birthday = ref<string | null>(null)
</script>

<template>
  <UField label="Birthday" description="We'll send you a gift on the day.">
    <UDateInput v-model="birthday" />
  </UField>
</template>
