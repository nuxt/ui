<script setup lang="ts">
import type { ComboboxItem } from '@nuxt/ui'

const items = ref(['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'France', 'Germany', 'Japan', 'Sweden', 'Switzerland'])

const recent = ref<ComboboxItem[]>([
  { type: 'group', label: 'Recent', items: ['France', 'Japan', 'Sweden'] }
])
</script>

<template>
  <UCombobox :items="items" :empty-items="recent" placeholder="Search a country" aria-label="Country" class="w-56" />
</template>
