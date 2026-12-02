<script setup lang="ts">
import type { FileInputItem } from '@nuxt/ui'

const files = ref<FileInputItem[]>([{
  name: 'nuxt.png',
  size: 1000,
  type: 'image/png',
  avatar: {
    src: 'https://github.com/nuxt.png',
    alt: 'Nuxt'
  }
}])
</script>

<template>
  <UFileInput
    v-model="files"
    layout="list"
    label="Drop your images here"
    description="SVG, PNG, JPG or GIF"
    accept="image/*"
    multiple
    class="w-96 min-h-48"
  />
</template>
