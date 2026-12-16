<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

const toast = useToast()

const items: CommandItem[] = [{
  label: 'Copy link',
  icon: 'i-lucide-link',
  onSelect: () => toast.add({ title: 'Link copied' })
}, {
  label: 'Duplicate',
  value: 'duplicate',
  icon: 'i-lucide-copy'
}, {
  label: 'Archive',
  value: 'archive',
  icon: 'i-lucide-archive'
}]

function onAction(value: string) {
  toast.add({ title: `Ran ${value}` })
}
</script>

<template>
  <UCommand :items="items" class="flex-1" @action="onAction" />
</template>
