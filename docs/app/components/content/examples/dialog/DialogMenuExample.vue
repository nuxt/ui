<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const open = ref(false)

const items: DropdownMenuItem[] = [{
  label: 'Rename…',
  icon: 'i-lucide-pencil',
  onSelect: () => {
    open.value = true
  }
}, {
  label: 'Duplicate',
  icon: 'i-lucide-copy'
}]
</script>

<template>
  <UDropdownMenu :items="items">
    <UButton icon="i-lucide-ellipsis" color="neutral" variant="subtle" aria-label="File actions" />
  </UDropdownMenu>

  <UDialog v-model:open="open" title="Rename file" description="Names must be unique in a folder." :ui="{ footer: 'justify-end' }">
    <template #body>
      <UInput default-value="report.pdf" aria-label="Name" class="w-full" />
    </template>

    <template #footer="{ close }">
      <UButton label="Cancel" color="neutral" variant="outline" @click="close" />
      <UButton label="Rename" color="neutral" @click="close('rename')" />
    </template>
  </UDialog>
</template>
