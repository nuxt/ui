<template>
  <UPopover>
    <UTooltip text="Notifications">
      <UButton icon="i-lucide-bell" color="neutral" variant="subtle" aria-label="Notifications" />
    </UTooltip>

    <template #content>
      <Placeholder class="size-48 m-4 inline-flex" />
    </template>
  </UPopover>
</template>
