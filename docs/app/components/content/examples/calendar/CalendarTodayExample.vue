<script setup lang="ts">
import { todayDate } from '@nuxt/ui/calendar'

const date = ref<string | null>(null)
const month = ref<string>()

function selectToday() {
  date.value = todayDate()
  month.value = date.value.slice(0, 7)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <UCalendar v-model="date" v-model:month="month" />

    <UButton color="neutral" variant="outline" class="justify-center" @click="selectToday">
      Today
    </UButton>
  </div>
</template>
