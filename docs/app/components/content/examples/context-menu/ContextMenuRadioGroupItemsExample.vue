<script setup lang="ts">
import type { ContextMenuItem } from '@nuxt/ui'

const appearance = ref<'system' | 'light' | 'dark'>('system')

const items = computed<ContextMenuItem[]>(() => [{
  label: 'Appearance',
  type: 'label'
}, {
  type: 'separator'
}, {
  label: 'Appearance',
  type: 'radiogroup',
  modelValue: appearance.value,
  onUpdateModelValue(value) {
    appearance.value = value
  },
  children: [{
    label: 'System',
    icon: 'i-lucide-monitor',
    value: 'system'
  }, {
    label: 'Light',
    icon: 'i-lucide-sun',
    value: 'light'
  }, {
    label: 'Dark',
    icon: 'i-lucide-moon',
    value: 'dark'
  }]
}])
</script>

<template>
  <UContextMenu :items="items" :ui="{ content: 'w-48' }">
    <div class="flex items-center justify-center rounded-md border border-dashed border-accented text-sm aspect-video w-72">
      Right click here
    </div>
  </UContextMenu>
</template>
