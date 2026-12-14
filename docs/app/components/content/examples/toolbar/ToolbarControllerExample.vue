<script setup lang="ts">
import type { ToolbarItem } from '@nuxt/ui'

const items: ToolbarItem[] = [{
  'type': 'toggle',
  'icon': 'i-lucide-bold',
  'aria-label': 'Bold'
}, {
  'type': 'toggle',
  'icon': 'i-lucide-italic',
  'aria-label': 'Italic'
}, {
  'type': 'toggle',
  'icon': 'i-lucide-underline',
  'aria-label': 'Underline'
}]

const toolbar = useTemplateRef('toolbar')

defineShortcuts({
  'alt+f10': () => toolbar.value?.controller.focus()
})
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <UButton label="Focus the toolbar" color="neutral" variant="outline" @click="toolbar?.controller.focus()" />

    <UToolbar ref="toolbar" :items="items" aria-label="Formatting" />
  </div>
</template>
