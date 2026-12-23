<script setup lang="ts">
const controller = createCommandController()

const items = [{
  label: 'Change theme',
  icon: 'i-lucide-palette',
  items: ['Light', 'Dark', 'System']
}, 'Settings', 'Help']
</script>

<template>
  <div class="flex flex-col gap-2 flex-1">
    <div class="flex flex-wrap gap-2">
      <UButton label="Focus" color="neutral" variant="subtle" @click="controller.focus()" />
      <UButton label="Open themes" color="neutral" variant="subtle" @click="controller.push('Change theme')" />
      <UButton label="Go back" color="neutral" variant="subtle" @click="controller.pop()" />
      <UButton label="Run the highlighted command" color="neutral" variant="subtle" @click="controller.run()" />
    </div>

    <UCommand :controller="controller" :items="items" class="h-60" />
  </div>
</template>
