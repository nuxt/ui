<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

const toast = useToast()
const colorMode = useColorMode()

const pages = ref<string[]>([])

const items = computed<CommandItem[]>(() => [{
  type: 'group',
  label: 'Actions',
  items: [{
    label: 'Create new',
    icon: 'i-lucide-plus',
    placeholder: 'What do you want to create?',
    items: [{
      label: 'New file',
      icon: 'i-lucide-file-plus',
      description: 'Create a new file in the current directory'
    }, {
      label: 'New folder',
      icon: 'i-lucide-folder-plus',
      description: 'Create a new folder in the current directory'
    }]
  }, {
    label: 'Change theme',
    icon: 'i-lucide-palette',
    placeholder: 'Pick a theme...',
    items: [{
      label: 'System',
      value: 'system',
      icon: 'i-lucide-monitor',
      onSelect: () => colorMode.preference = 'system'
    }, {
      label: 'Light',
      value: 'light',
      icon: 'i-lucide-sun',
      onSelect: () => colorMode.preference = 'light'
    }, {
      label: 'Dark',
      value: 'dark',
      icon: 'i-lucide-moon',
      onSelect: () => colorMode.preference = 'dark'
    }]
  }]
}])

function onAction(value: string) {
  toast.add({ title: `Ran ${value}` })
  pages.value = []
}
</script>

<template>
  <UCommand v-model:pages="pages" :items="items" class="flex-1 h-60" @action="onAction" />
</template>
