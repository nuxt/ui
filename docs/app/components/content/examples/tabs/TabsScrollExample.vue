<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

const items: TabsItem[] = Array.from({ length: 20 }, (_, index) => ({
  label: `Chapter ${index + 1}`,
  value: `chapter-${index + 1}`,
  content: `This is chapter ${index + 1}.`
}))

const active = ref<string | null>('chapter-1')
</script>

<template>
  <div class="flex flex-col gap-4 w-full">
    <div class="flex items-center gap-2">
      <UButton label="First chapter" color="neutral" variant="outline" @click="active = 'chapter-1'" />
      <UButton label="Last chapter" color="neutral" variant="outline" @click="active = 'chapter-20'" />
    </div>

    <UTabs
      v-model="active"
      :items="items"
      variant="link"
      aria-label="Chapters"
      :ui="{ list: 'overflow-x-auto', tab: 'shrink-0' }"
    />
  </div>
</template>
