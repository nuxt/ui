<script setup lang="ts">
const zoom = useTemplateRef('zoom')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Zoom in" color="neutral" variant="outline" @click="zoom?.controller.increment({ large: true })" />
      <UButton label="Actual size" color="neutral" variant="outline" @click="zoom?.controller.setValue(1)" />
      <UButton label="Focus" color="neutral" variant="outline" @click="zoom?.controller.focus()" />
    </div>

    <UNumberInput
      ref="zoom"
      :default-value="1"
      :min="0.1"
      :max="4"
      :step="0.01"
      :large-step="0.25"
      :format="{ style: 'percent' }"
      aria-label="Zoom"
    />
  </div>
</template>
