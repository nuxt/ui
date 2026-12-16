<script setup lang="ts">
const datePicker = useTemplateRef('datePicker')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Christmas" color="neutral" variant="outline" @click="datePicker?.controller.setValue('2025-12-25')" />
      <UButton label="Open" color="neutral" variant="outline" @click="datePicker?.controller.open()" />
      <UButton label="Clear" color="neutral" variant="outline" @click="datePicker?.controller.clear()" />
    </div>

    <UDatePicker ref="datePicker" aria-label="Publish on" />
  </div>
</template>
