<script setup lang="ts">
import type { AutocompleteItem } from '@nuxt/ui'

const items = ref([
  {
    label: 'bug',
    value: 'bug',
    chip: {
      color: 'error'
    }
  },
  {
    label: 'feature',
    value: 'feature',
    chip: {
      color: 'success'
    }
  },
  {
    label: 'enhancement',
    value: 'enhancement',
    chip: {
      color: 'info'
    }
  }
] satisfies AutocompleteItem[])

const value = ref('')
</script>

<template>
  <UAutocomplete v-model="value" :items="items" placeholder="Add a label" aria-label="Label" />
</template>
