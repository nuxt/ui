<script setup lang="ts">
const modelValue = ref<[string, string] | null>(['2022-01-01', '2022-01-09'])
</script>

<template>
  <UCalendar v-model="modelValue" mode="range" :unavailable="[{ from: '2022-01-10', to: '2022-01-16' }, { weekday: [0] }]" />
</template>
