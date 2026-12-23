<script setup lang="ts">
const toast = useToast()

let attempts = 0

async function deleteProject() {
  await new Promise(resolve => setTimeout(resolve, 1200))

  if (attempts++ === 0) {
    toast.add({ title: 'Couldn\'t delete the project, try again.', color: 'error' })
    throw new Error('Couldn\'t delete the project')
  }

  toast.add({ title: 'Project deleted', color: 'success' })
}
</script>

<template>
  <UAlertDialog
    title="Delete this project?"
    description="The project, its files and its deployment history will be deleted for everyone on your team."
    pending-announcement="Deleting the project"
    :confirm="{ onClick: deleteProject }"
  >
    <UButton label="Delete project" color="error" variant="subtle" />

    <template #confirm="{ state }">
      <UButton :label="state.error ? 'Try again' : 'Delete'" color="error" :loading="state.pending" />
    </template>
  </UAlertDialog>
</template>
