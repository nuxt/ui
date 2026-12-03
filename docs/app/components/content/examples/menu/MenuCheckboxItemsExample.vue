<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const showBookmarks = ref(true)

const items = computed(() => [{
  type: 'group',
  label: 'Interface',
  items: [{
    type: 'checkbox',
    value: 'bookmarks',
    label: 'Show bookmarks',
    icon: 'i-lucide-bookmark',
    checked: showBookmarks.value,
    onCheckedChange(checked: boolean) {
      showBookmarks.value = checked
    }
  }, {
    type: 'checkbox',
    value: 'history',
    label: 'Show history',
    icon: 'i-lucide-clock',
    defaultChecked: true
  }, {
    type: 'checkbox',
    value: 'downloads',
    label: 'Show downloads',
    icon: 'i-lucide-download'
  }]
}] satisfies MenuItem[])

function onCheckedChange(checked: boolean, details: { value: string }) {
  console.log(`${details.value} is ${checked ? 'on' : 'off'}`)
}
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }" @checked-change="onCheckedChange">
    <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
  </UMenu>
</template>
