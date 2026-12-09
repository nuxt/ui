<script setup lang="ts">
import { addDays, todayDate } from '@nuxt/ui/calendar'

const today = todayDate()

const presets = [
  { label: 'Today', value: [today, today] as [string, string] },
  { label: 'Last 7 days', value: [addDays(today, -6), today] as [string, string] },
  { label: 'Last 30 days', value: [addDays(today, -29), today] as [string, string] },
  { label: 'Last 90 days', value: [addDays(today, -89), today] as [string, string] }
]

const modelValue = ref<[string, string] | null>(presets[1]!.value)
</script>

<template>
  <UDatePicker v-model="modelValue" mode="range" :presets="presets" />
</template>
