<template>
  <UDialog title="Quarterly report" description="Updated today.">
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #close>
      <UButton
        label="Open the full page"
        trailing-icon="i-lucide-arrow-up-right"
        color="neutral"
        variant="link"
        size="xs"
        to="/docs/components/dialog"
      />
    </template>

    <template #body>
      <Placeholder class="h-48" />
    </template>
  </UDialog>
</template>
