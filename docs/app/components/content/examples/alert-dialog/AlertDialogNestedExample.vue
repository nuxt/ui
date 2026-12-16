<script setup lang="ts">
const open = ref(false)
</script>

<template>
  <UAlertDialog
    v-model:open="open"
    title="Delete this workspace?"
    description="All 12 projects and their deployments will be deleted for everyone on your team."
    :confirm="false"
  >
    <UButton label="Delete workspace" color="error" variant="subtle" />

    <template #footer="{ close }">
      <UButton label="Cancel" color="neutral" variant="outline" @click="close()" />

      <UAlertDialog
        title="Are you absolutely sure?"
        description="There's no way to get the workspace back."
        :cancel="{ label: 'Go back' }"
        :confirm="{ label: 'Delete workspace', color: 'error' }"
        @open-change="(value, { returnValue }) => !value && returnValue === 'confirm' && (open = false)"
      >
        <UButton label="Delete" color="error" />
      </UAlertDialog>
    </template>
  </UAlertDialog>
</template>
