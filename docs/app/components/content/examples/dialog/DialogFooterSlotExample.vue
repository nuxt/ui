<script setup lang="ts">
const open = ref(false)
</script>

<template>
  <UDialog v-model:open="open" title="Dialog with footer" description="This is useful when you want a form in a Dialog." :ui="{ footer: 'justify-end' }">
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <Placeholder class="h-48" />
    </template>

    <template #footer="{ close }">
      <UButton label="Cancel" color="neutral" variant="outline" @click="close" />
      <UButton label="Submit" color="neutral" />
    </template>
  </UDialog>
</template>
