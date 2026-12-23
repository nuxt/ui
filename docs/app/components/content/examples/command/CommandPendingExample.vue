<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

const toast = useToast()

const items: CommandItem[] = [{
  label: 'Deploy to production',
  icon: 'i-lucide-rocket',
  onSelect: async () => {
    await new Promise(resolve => setTimeout(resolve, 2000))
    toast.add({ title: 'Deployed' })
  }
}, {
  label: 'Clear the cache',
  icon: 'i-lucide-trash',
  onSelect: async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.add({ title: 'Cache cleared' })
  }
}]
</script>

<template>
  <UCommand :items="items" class="flex-1" />
</template>
