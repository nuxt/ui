<script setup lang="ts">
const files = ref<File[]>([])
const progress = reactive(new Map<File, number>())

function onUpdateFiles(value: File[]) {
  files.value = value

  for (const file of progress.keys()) {
    if (!value.includes(file)) progress.delete(file)
  }
  for (const file of value) {
    if (!progress.has(file)) progress.set(file, 0)
  }
}

useIntervalFn(() => {
  for (const [file, value] of progress) {
    if (value < 100) progress.set(file, Math.min(value + 2, 100))
  }
}, 100)
</script>

<template>
  <UFileInput
    :model-value="files"
    layout="list"
    label="Drop your images here"
    description="SVG, PNG, JPG or GIF"
    accept="image/*"
    multiple
    class="w-96 min-h-48"
    @update:model-value="onUpdateFiles"
  >
    <template #file-trailing="{ file, removeFile }">
      <div class="ms-auto flex items-center gap-2">
        <UProgress
          v-if="(progress.get(file) ?? 0) < 100"
          :value="progress.get(file) ?? 0"
          :aria-label="`Uploading ${file.name}`"
          size="xs"
          class="w-20"
        />
        <UIcon v-else name="i-lucide-circle-check" class="size-5 text-success" />
        <UButton
          color="neutral"
          variant="link"
          icon="i-lucide-x"
          :aria-label="`Remove ${file.name}`"
          @click="removeFile(file)"
        />
      </div>
    </template>
  </UFileInput>
</template>
