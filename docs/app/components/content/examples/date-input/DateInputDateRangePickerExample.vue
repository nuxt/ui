<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'

const dateInput = useTemplateRef('dateInput')

const modelValue = shallowRef({
  start: new CalendarDate(2022, 1, 10),
  end: new CalendarDate(2022, 1, 20)
})
</script>

<template>
  <UDateInput ref="dateInput" v-model="modelValue" range>
    <template #trailing>
      <UPopover :content="{ anchor: dateInput?.inputsRef[0]?.$el }">
        <UButton
          color="neutral"
          variant="ghost"
          icon="i-lucide-calendar"
          aria-label="Select a date range"
        />

        <template #content>
          <UCalendar v-model="modelValue" class="p-2" :number-of-months="2" range />
        </template>
      </UPopover>
    </template>
  </UDateInput>
</template>
