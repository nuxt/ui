<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const appearance = ref<'system' | 'light' | 'dark'>('system')

const items = computed<DropdownMenuItem[]>(() => [{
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
  <UDropdownMenu :items="items" :content="{ align: 'start' }" :ui="{ content: 'w-48' }">
    <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
  </UDropdownMenu>
</template>
