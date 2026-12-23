<script setup lang="ts">
defineProps<{
  count: number
}>()

const emit = defineEmits(['close'])
</script>

<template>
  <UDialog :title="`This dialog was opened programmatically ${count} times`">
    <template #footer>
      <UButton color="neutral" label="Close" @click="emit('close')" />
    </template>
  </UDialog>
</template>
