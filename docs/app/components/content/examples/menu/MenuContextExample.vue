<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const items: MenuItem[] = [{
  label: 'Back'
}, {
  label: 'Forward',
  disabled: true
}, {
  label: 'Reload'
}, {
  type: 'separator'
}, {
  label: 'Save page as…'
}, {
  label: 'Print…'
}]
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }">
    <template #context>
      <div tabindex="0" class="flex items-center justify-center rounded-md border border-dashed border-strong text-sm aspect-video w-72 outline-primary focus-visible:outline-2">
        Right click here
      </div>
    </template>
  </UMenu>
</template>
