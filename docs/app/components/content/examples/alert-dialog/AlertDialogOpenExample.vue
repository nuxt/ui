<script setup lang="ts">
const open = ref(false)

defineShortcuts({
  o: () => open.value = !open.value
})
</script>

<template>
  <UAlertDialog v-model:open="open" title="Discard unsaved changes?" description="Your edits will be lost if you leave without saving." :cancel="{ label: 'Keep editing' }" :confirm="{ label: 'Discard' }">
    <UButton label="Open" color="neutral" variant="subtle" />
  </UAlertDialog>
</template>
