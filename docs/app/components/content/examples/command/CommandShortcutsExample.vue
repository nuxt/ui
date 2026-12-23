<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

const toast = useToast()

const items: CommandItem[] = [{
  label: 'New tab',
  icon: 'i-lucide-app-window',
  shortcut: 'mod+alt+t'
}, {
  label: 'Save as…',
  icon: 'i-lucide-save',
  shortcut: 'mod+alt+shift+s'
}, {
  label: 'Print…',
  icon: 'i-lucide-printer',
  shortcut: 'mod+alt+p'
}]
</script>

<template>
  <UCommand :items="items" class="flex-1" @action="toast.add({ title: $event })" />
</template>
