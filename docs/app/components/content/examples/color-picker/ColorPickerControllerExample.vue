<script setup lang="ts">
const picker = useTemplateRef('picker')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Use purple" color="neutral" variant="outline" @click="picker?.controller.setValue('#a855f7')" />
      <UButton label="Focus" color="neutral" variant="outline" @click="picker?.controller.focus()" />
    </div>

    <UColorPicker ref="picker" default-value="#0ea5e9" aria-label="Theme color" />
  </div>
</template>
