<script setup lang="ts">
import type { ComboboxItemObject } from '@nuxt/ui'

const items = ref(['Next.js', 'Nuxt', 'SvelteKit', 'Remix', 'Astro', 'SolidStart', 'Qwik City'])

// A number ranks the items, best first: here the labels that start with the text come before the others
function filter(item: Pick<ComboboxItemObject, 'label'>, query: string) {
  const index = item.label.toLowerCase().indexOf(query.toLowerCase())

  return index === -1 ? false : index === 0 ? 2 : 1
}
</script>

<template>
  <UCombobox :items="items" :filter="filter" placeholder="Type &quot;s&quot;" aria-label="Framework" class="w-48" />
</template>
