<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

const studioIcons = useStudioIcons()

const toast = useToast()

const items = computed<CommandItem[]>(() => [
  {
    type: 'group',
    label: 'Users',
    items: [
      {
        label: 'Benjamin Canac',
        description: 'benjamincanac',
        avatar: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac', loading: 'lazy' }
      },
      {
        label: 'Hugo Richard',
        description: 'HugoRCD',
        avatar: { src: 'https://github.com/HugoRCD.png', alt: 'Hugo Richard', loading: 'lazy' }
      },
      {
        label: 'Sébastien Chopin',
        description: 'atinux',
        avatar: { src: 'https://github.com/atinux.png', alt: 'Sébastien Chopin', loading: 'lazy' }
      }
    ]
  },
  {
    type: 'group',
    label: 'Actions',
    items: [
      {
        label: 'Add new file',
        description: 'Create a new file in the current workspace.',
        icon: studioIcons.filePlus,
        onSelect() {
          toast.add({ title: 'Add new file' })
        }
      },
      {
        label: 'Add new folder',
        description: 'Create a new folder in the current workspace.',
        icon: studioIcons.folderPlus,
        onSelect() {
          toast.add({ title: 'Add new folder' })
        }
      },
      {
        label: 'Add label',
        description: 'Add a label to the current item.',
        icon: studioIcons.tag,
        onSelect() {
          toast.add({ title: 'Add label' })
        }
      }
    ]
  }
])
</script>

<template>
  <UCommand
    :items="items"
    :input="{ placeholder: 'Search users and actions...' }"
    class="h-71.5"
  />
</template>
