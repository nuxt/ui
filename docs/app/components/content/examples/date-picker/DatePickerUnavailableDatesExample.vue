<script setup lang="ts">
const modelValue = ref<[string, string] | null>(null)
</script>

<template>
  <UField label="Stay" description="Two to seven nights, no check-in on a booked night.">
    <UDatePicker
      v-model="modelValue"
      mode="range"
      :months="2"
      default-month="2026-10"
      :unavailable="['2026-10-14', '2026-10-15', { from: '2026-10-24', to: '2026-10-26' }]"
      :min-days="3"
      :max-days="8"
    />
  </UField>
</template>
