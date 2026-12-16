<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const route = useRoute()

const items: TreeItem[] = [
  {
    value: 'getting-started',
    label: 'Getting started',
    children: [
      { value: '/docs/getting-started', label: 'Introduction', to: '/docs/getting-started' },
      { value: '/docs/getting-started/installation/nuxt', label: 'Installation', to: '/docs/getting-started/installation/nuxt' }
    ]
  },
  {
    value: 'components',
    label: 'Components',
    children: [
      { value: '/docs/components/tabs', label: 'Tabs', to: '/docs/components/tabs' },
      { value: '/docs/components/tree', label: 'Tree', to: '/docs/components/tree' }
    ]
  },
  { value: 'github', label: 'GitHub', href: 'https://github.com/nuxt/ui', target: '_blank', trailingIcon: 'i-lucide-arrow-up-right' }
]
</script>

<template>
  <UTree :items="items" :current="route.path" mode="none" aria-label="Docs" />
</template>
