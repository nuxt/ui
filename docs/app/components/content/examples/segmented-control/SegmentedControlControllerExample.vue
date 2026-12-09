<script setup lang="ts">
const range = useTemplateRef('range')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Show month" color="neutral" variant="outline" @click="range?.controller.setValue('month')" />
      <UButton label="Focus" color="neutral" variant="outline" @click="range?.controller.focus()" />
    </div>

    <USegmentedControl ref="range" :items="['day', 'week', 'month']" default-value="week" aria-label="Range" />
  </div>
</template>
