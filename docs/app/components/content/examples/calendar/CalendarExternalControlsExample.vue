<script setup lang="ts">
import { addMonths } from '@nuxt/ui/calendar'

const date = ref('2025-04-02')
const month = ref('2025-04')

function turn(months: number) {
  month.value = addMonths(`${month.value}-01`, months).slice(0, 7)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <UCalendar v-model="date" v-model:month="month" :month-controls="false" :year-controls="false" />

    <div class="flex justify-between gap-4">
      <UButton color="neutral" variant="outline" @click="turn(-1)">
        Prev
      </UButton>

      <UButton color="neutral" variant="outline" @click="turn(1)">
        Next
      </UButton>
    </div>
  </div>
</template>
