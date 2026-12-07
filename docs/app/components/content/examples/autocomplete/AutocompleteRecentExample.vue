<script setup lang="ts">
import type { AutocompleteItem } from '@nuxt/ui'

const items = ref(['react hooks', 'tailwind grid', 'web components', 'vue v-model', 'nuxt layers', 'vite plugins'])

const recent = ref<AutocompleteItem[]>([
  { type: 'group', label: 'Recent searches', items: ['vue v-model', 'nuxt layers'] }
])
</script>

<template>
  <UAutocomplete
    :items="items"
    :empty-items="recent"
    open-on-focus
    icon="i-lucide-search"
    placeholder="Search the docs"
    aria-label="Search"
    class="w-56"
  />
</template>
