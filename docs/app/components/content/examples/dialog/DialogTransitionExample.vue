<template>
  <UDialog
    title="Slide and fade"
    description="The content moves up as it fades in, and back down as it leaves."
    :transition="false"
    :ui="{
      backdrop: 'transition-opacity duration-300 data-starting-style:opacity-0 data-ending-style:opacity-0',
      content: 'transition-[opacity,translate] duration-300 ease-out data-starting-style:opacity-0 data-starting-style:translate-y-4 data-ending-style:opacity-0 data-ending-style:translate-y-4'
    }"
  >
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <Placeholder class="h-48" />
    </template>
  </UDialog>
</template>
