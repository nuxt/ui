<template>
  <UAlertDialog
    title="Delete this project?"
    description="The project, its files and its deployment history will be deleted for everyone on your team."
    :confirm="{ label: 'Delete', color: 'error' }"
  >
    <UButton label="Delete project" color="error" variant="subtle" />
  </UAlertDialog>
</template>
