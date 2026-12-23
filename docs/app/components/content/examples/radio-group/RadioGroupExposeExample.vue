<script setup lang="ts">
const group = useTemplateRef('group')
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Pick Dark" color="neutral" variant="outline" @click="group?.controller.setValue('Dark')" />
      <UButton label="Focus the group" color="neutral" variant="outline" @click="group?.controller.focus()" />
    </div>

    <URadioGroup ref="group" legend="Theme" :items="['System', 'Light', 'Dark']" default-value="System" />
  </div>
</template>
