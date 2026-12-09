<script setup lang="ts">
const time = ref<string | null>('12:30')
</script>

<template>
  <UField label="Time" help="Specify the time">
    <UTimeInput v-model="time" required />
  </UField>
</template>
