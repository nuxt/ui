<script setup lang="ts">
import { FileInput, FileInputDropzone, FileInputTrigger, FileInputList, FileInputItem, FileInputItemRemove } from '@nuxt/ui/file-input'
</script>

<template>
  <FileInput multiple layout="list" class="w-96 gap-2">
    <FileInputDropzone class="flex-row justify-between items-center gap-3 px-4 py-3">
      <FileInputTrigger>
        <span class="sr-only">Attach files</span>
      </FileInputTrigger>

      <UIcon name="i-lucide-paperclip" class="size-5 text-muted shrink-0" />
      <p class="flex-1 text-sm text-muted">
        Drop, paste or click to attach files
      </p>
    </FileInputDropzone>

    <FileInputList>
      <FileInputItem v-slot="{ state }">
        <span class="truncate">{{ state.file.name }}</span>
        <FileInputItemRemove class="ms-auto" />
      </FileInputItem>
    </FileInputList>
  </FileInput>
</template>
