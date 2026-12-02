<script setup lang="ts">
const emit = defineEmits<{ close: [value: boolean] }>()
</script>

<template>
  <UDialog title="Delete project?" description="Opened with useOverlay, no component to place.">
    <template #footer>
      <UButton label="Cancel" color="neutral" variant="outline" @click="emit('close', false)" />
      <UButton label="Delete" color="error" @click="emit('close', true)" />
    </template>
  </UDialog>
</template>
