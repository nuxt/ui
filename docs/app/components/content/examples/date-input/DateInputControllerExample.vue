<script setup lang="ts">
const dateInput = useTemplateRef('dateInput')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Christmas" color="neutral" variant="outline" @click="dateInput?.controller.setValue('2025-12-25')" />
      <UButton label="Edit year" color="neutral" variant="outline" @click="dateInput?.controller.focus('year')" />
      <UButton label="Clear" color="neutral" variant="outline" @click="dateInput?.controller.clear()" />
    </div>

    <UDateInput ref="dateInput" aria-label="Publish on" />
  </div>
</template>
