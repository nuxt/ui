<template>
  <UAlertDialog
    title="Clear your history?"
    description="Recent searches and visited pages are removed from this device."
    :trigger="{ shortcut: 'mod+shift+h' }"
    :confirm="{ label: 'Clear' }"
  >
    <UButton label="Clear history" color="neutral" variant="subtle">
      <template #trailing>
        <UKbd value="meta" />
        <UKbd value="shift" />
        <UKbd value="h" />
      </template>
    </UButton>
  </UAlertDialog>
</template>
