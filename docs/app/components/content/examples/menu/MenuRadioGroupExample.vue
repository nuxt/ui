<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const position = ref<string | null>('bottom')

const items = computed(() => [{
  type: 'radio-group',
  name: 'position',
  label: 'Panel position',
  value: position.value,
  onValueChange(value: string) {
    position.value = value
  },
  items: [{
    value: 'top',
    label: 'Top'
  }, {
    value: 'bottom',
    label: 'Bottom'
  }, {
    value: 'right',
    label: 'Right'
  }]
}, {
  type: 'separator'
}, {
  type: 'radio-group',
  name: 'density',
  label: 'Density',
  defaultValue: 'comfortable',
  items: [{
    value: 'compact',
    label: 'Compact'
  }, {
    value: 'comfortable',
    label: 'Comfortable'
  }]
}] satisfies MenuItem[])
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }">
    <UButton :label="`Panel: ${position}`" color="neutral" variant="outline" icon="i-lucide-panel-bottom" />
  </UMenu>
</template>
