<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const zoom = ref(100)

const items: MenuItem[] = [{
  label: 'Zoom in',
  icon: 'i-lucide-zoom-in',
  closeOnSelect: false,
  onSelect() {
    zoom.value += 10
  }
}, {
  label: 'Zoom out',
  icon: 'i-lucide-zoom-out',
  onSelect(event) {
    // Keeps the menu open for this press, and skips `@action`
    event.preventDefault()

    zoom.value -= 10
  }
}, {
  type: 'separator'
}, {
  label: 'Reset',
  icon: 'i-lucide-rotate-ccw',
  onSelect() {
    zoom.value = 100
  }
}]
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }">
    <UButton :label="`Zoom ${zoom}%`" color="neutral" variant="outline" icon="i-lucide-search" />
  </UMenu>
</template>
