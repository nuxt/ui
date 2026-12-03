<template>
  <div class="relative grid place-items-center w-full h-72 rounded-lg ring ring-default overflow-hidden">
    <UDialog
      title="Delete this draft?"
      description="The preview keeps its dialog inside the frame."
      modal="trap-focus"
      backdrop
      :close-on-outside-press="false"
      :content="{ inline: true }"
      :ui="{ content: 'w-[calc(100%-2rem)] max-h-[calc(100%-2rem)]', footer: 'justify-end' }"
    >
      <UButton label="Delete draft" color="neutral" variant="subtle" />

      <template #footer="{ close }">
        <UButton label="Cancel" color="neutral" variant="outline" @click="close" />
        <UButton label="Delete" color="error" @click="close" />
      </template>
    </UDialog>
  </div>
</template>
