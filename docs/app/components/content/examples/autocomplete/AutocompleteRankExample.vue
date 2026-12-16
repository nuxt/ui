<script setup lang="ts">
import type { AutocompleteItemObject } from '@nuxt/ui'

const items = ref(['Next.js', 'Nuxt', 'SvelteKit', 'Remix', 'Astro', 'SolidStart', 'Qwik City'])

// A number ranks the suggestions, best first: here the labels that start with the text come before the others
function filter(item: Pick<AutocompleteItemObject, 'label'>, query: string) {
  const index = item.label.toLowerCase().indexOf(query.toLowerCase())

  return index === -1 ? false : index === 0 ? 2 : 1
}
</script>

<template>
  <UAutocomplete :items="items" :filter="filter" placeholder="Type &quot;s&quot;" aria-label="Framework" class="w-48" />
</template>
