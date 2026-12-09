<script setup lang="ts">
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator } from '@nuxt/ui/toolbar'

const marks = [
  { value: 'bold', icon: 'i-lucide-bold', label: 'Bold' },
  { value: 'italic', icon: 'i-lucide-italic', label: 'Italic' },
  { value: 'underline', icon: 'i-lucide-underline', label: 'Underline' }
]
</script>

<template>
  <Toolbar aria-label="Formatting" class="rounded-md ring ring-default p-1">
    <ToolbarGroup aria-label="Marks">
      <UTooltip v-for="mark in marks" :key="mark.value" :text="mark.label">
        <UToggle :value="mark.value" :icon="mark.icon" :aria-label="mark.label" />
      </UTooltip>
    </ToolbarGroup>

    <ToolbarSeparator />

    <ToolbarButton icon="i-lucide-link" aria-label="Insert link" />

    <ToolbarSeparator />

    <ToolbarLink label="Help" icon="i-lucide-circle-help" href="https://ui.nuxt.com" target="_blank" />
  </Toolbar>
</template>
