<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'

const dateInput = useTemplateRef('dateInput')

const modelValue = shallowRef(new CalendarDate(2022, 1, 10))
</script>

<template>
  <UDateInput ref="dateInput" v-model="modelValue">
    <template #trailing>
      <UPopover :content="{ anchor: dateInput?.inputsRef[3]?.$el }">
        <UButton
          color="neutral"
          variant="ghost"
          icon="i-lucide-calendar"
          aria-label="Select a date"
        />

        <template #content>
          <UCalendar v-model="modelValue" class="p-2" />
        </template>
      </UPopover>
    </template>
  </UDateInput>
</template>
