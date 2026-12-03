<template>
  <UDialog title="New contact" description="Add someone to your address book." :trigger="{ shortcut: 'mod+j' }">
    <UButton label="New contact" icon="i-lucide-plus" color="neutral" variant="subtle">
      <template #trailing>
        <UKbd value="meta" />
        <UKbd value="J" />
      </template>
    </UButton>

    <template #body>
      <Placeholder class="h-48" />
    </template>
  </UDialog>
</template>
