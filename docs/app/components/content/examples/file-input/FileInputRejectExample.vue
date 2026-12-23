<script setup lang="ts">
import type { FileRejection } from '@nuxt/ui'

const value = ref<File[]>([])

const toast = useToast()

const messages: Record<string, string> = {
  'file-type': 'is not an image',
  'file-too-large': 'is over 2MB',
  'too-many-files': 'is one file too many'
}

function onReject(rejected: FileRejection[]) {
  toast.add({
    title: 'Some files were left out',
    description: rejected.map(({ file, reasons }) => `${file.name} ${reasons.map(reason => messages[reason] ?? reason).join(' and ')}`).join(', '),
    color: 'error'
  })
}
</script>

<template>
  <UFileInput
    v-model="value"
    accept="image/*"
    :max-size="2_000_000"
    :max-files="3"
    icon="i-lucide-image"
    label="Drop your images here"
    description="SVG, PNG, JPG or GIF (max. 2MB, 3 files)"
    multiple
    class="w-96 min-h-48"
    @reject="onReject"
  />
</template>
