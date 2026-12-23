<script setup lang="ts">
import type { AutocompleteItem } from '@nuxt/ui'

const items = ref([
  { label: 'Introduction', value: 'introduction', icon: 'i-lucide-house', to: '/docs/getting-started' },
  { label: 'Installation', value: 'installation', icon: 'i-lucide-download', to: '/docs/getting-started/installation/nuxt' },
  { label: 'Theme', value: 'theme', icon: 'i-lucide-palette', to: '/docs/getting-started/theme/design-system' },
  { label: 'GitHub', value: 'github', icon: 'i-simple-icons-github', href: 'https://github.com/nuxt/ui', target: '_blank' }
] satisfies AutocompleteItem[])
</script>

<template>
  <UAutocomplete :items="items" icon="i-lucide-search" placeholder="Go to…" aria-label="Go to" class="w-56" />
</template>
