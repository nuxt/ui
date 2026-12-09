<script setup lang="ts">
const modelValue = ref('2022-01-10')

function getColorByDate(date: string) {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay()

  if (day % 6 === 0) {
    return undefined
  }

  return day % 3 === 0 ? 'error' : 'success'
}
</script>

<template>
  <UCalendar v-model="modelValue">
    <template #day="{ date, label }">
      <UChip :show="!!getColorByDate(date)" :color="getColorByDate(date)" size="2xs">
        {{ label }}
      </UChip>
    </template>
  </UCalendar>
</template>
