<script setup lang="ts">
const checkbox = useTemplateRef('checkbox')
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Toggle" color="neutral" variant="outline" @click="checkbox?.controller.toggle()" />
      <UButton label="Focus the checkbox" color="neutral" variant="outline" @click="checkbox?.controller.focus()" />
    </div>

    <UCheckbox ref="checkbox" label="Remember me" />
  </div>
</template>
