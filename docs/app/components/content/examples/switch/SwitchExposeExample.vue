<script setup lang="ts">
const wifi = useTemplateRef('wifi')
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Toggle" color="neutral" variant="outline" @click="wifi?.controller.toggle()" />
      <UButton label="Focus the switch" color="neutral" variant="outline" @click="wifi?.controller.focus()" />
    </div>

    <USwitch ref="wifi" label="Wi-Fi" default-checked />
  </div>
</template>
