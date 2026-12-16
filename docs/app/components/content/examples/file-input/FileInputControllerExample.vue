<script setup lang="ts">
const upload = useTemplateRef('upload')
</script>

<template>
  <div class="flex flex-col items-center gap-4 w-96">
    <div class="flex items-center gap-2">
      <UButton label="Choose files" color="neutral" variant="outline" @click="upload?.controller.open()" />
      <UButton label="Clear" color="neutral" variant="outline" @click="upload?.controller.clear()" />
    </div>

    <UFileInput
      ref="upload"
      layout="list"
      label="Drop your files here"
      multiple
      class="w-full min-h-32"
    />
  </div>
</template>
