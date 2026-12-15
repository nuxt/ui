<script setup lang="ts">
import { DatePicker, DatePickerInput, DatePickerTrailing, DatePickerTrigger, DatePickerContent } from '@nuxt/ui/date-picker'
import { CalendarHeader, CalendarHeading, CalendarPrevious, CalendarNext, CalendarBody, CalendarGrid, CalendarWeekdays, CalendarWeekday, CalendarWeeks, CalendarDay } from '@nuxt/ui/calendar'
</script>

<template>
  <DatePicker mode="range" :default-value="['2026-10-12', '2026-10-16']" :months="2" page-by="page">
    <DatePickerInput aria-label="Check-in" />
    <DatePickerInput end aria-label="Check-out" />
    <DatePickerTrailing>
      <DatePickerTrigger />
    </DatePickerTrailing>

    <DatePickerContent class="flex-col items-stretch">
      <CalendarHeader>
        <CalendarPrevious />
        <CalendarHeading />
        <CalendarNext />
      </CalendarHeader>

      <CalendarBody>
        <CalendarGrid v-for="offset in 2" :key="offset" :offset="offset - 1">
          <CalendarWeekdays v-slot="{ index }">
            <CalendarWeekday :index="index" />
          </CalendarWeekdays>
          <CalendarWeeks v-slot="{ cell }">
            <CalendarDay :value="cell.date" />
          </CalendarWeeks>
        </CalendarGrid>
      </CalendarBody>
    </DatePickerContent>
  </DatePicker>
</template>
