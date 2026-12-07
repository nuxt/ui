<template>
  <UDialog title="Edit project">
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <UPopover title="Visibility" arrow :ui="{ content: 'w-64' }">
        <UButton label="Visibility" icon="i-lucide-eye" color="neutral" variant="outline" />

        <template #content="{ close }">
          <div class="flex flex-col gap-1.5 p-4">
            <UButton label="Private" color="neutral" variant="outline" @click="close" />
            <UButton label="Public" color="neutral" variant="outline" @click="close" />
          </div>
        </template>
      </UPopover>
    </template>
  </UDialog>
</template>
