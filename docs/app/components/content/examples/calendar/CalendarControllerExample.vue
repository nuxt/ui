<script setup lang="ts">
const calendar = useTemplateRef('calendar')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Christmas" color="neutral" variant="outline" @click="calendar?.controller.setValue('2025-12-25')" />
      <UButton label="Show July" color="neutral" variant="outline" @click="calendar?.controller.setMonth('2025-07')" />
      <UButton label="Focus" color="neutral" variant="outline" @click="calendar?.controller.focus()" />
    </div>

    <UCalendar ref="calendar" default-value="2025-06-16" />
  </div>
</template>
