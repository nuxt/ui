<script setup lang="ts">
import { Calendar, CalendarHeader, CalendarHeading, CalendarPrevious, CalendarNext, CalendarBody, CalendarGrid, CalendarWeekdays, CalendarWeekday, CalendarWeeks, CalendarDay } from '@nuxt/ui/calendar'

const priceOf = (date: string) => 80 + ((Number(date.slice(8)) * 7) % 5) * 10
</script>

<template>
  <Calendar default-value="2025-10-16" size="lg">
    <CalendarHeader>
      <CalendarHeading class="text-start" />
      <CalendarPrevious />
      <CalendarNext />
    </CalendarHeader>

    <CalendarBody>
      <CalendarGrid>
        <CalendarWeekdays v-slot="{ index }">
          <CalendarWeekday :index="index" />
        </CalendarWeekdays>
        <CalendarWeeks v-slot="{ cell }">
          <CalendarDay v-slot="{ state }" :value="cell.date" class="h-12 rounded-md">
            <span class="flex flex-col items-center leading-tight">
              {{ state.label }}
              <span v-if="!state.outside" class="text-[0.625rem] opacity-75">${{ priceOf(state.date) }}</span>
            </span>
          </CalendarDay>
        </CalendarWeeks>
      </CalendarGrid>
    </CalendarBody>
  </Calendar>
</template>
