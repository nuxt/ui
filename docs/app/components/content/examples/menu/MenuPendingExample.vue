<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const toast = useToast()

const items: MenuItem[] = [{
  label: 'Save',
  icon: 'i-lucide-save',
  onSelect: () => new Promise(resolve => setTimeout(resolve, 2000))
}, {
  label: 'Publish',
  icon: 'i-lucide-rocket',
  value: 'publish'
}]

// A Promise from `@action` keeps the item pending too
async function onAction(value: string) {
  if (value === 'publish') {
    await new Promise(resolve => setTimeout(resolve, 2000))

    toast.add({ title: 'Published' })
  }
}
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }" @action="onAction">
    <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
  </UMenu>
</template>
