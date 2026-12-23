<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const items: AccordionItem[] = [
  {
    label: 'Why animate the height?',
    content: 'So the content below slides instead of jumping.'
  },
  {
    label: 'Where does the height come from?',
    content: 'The panel measures itself and writes the result to a CSS variable while it animates.'
  },
  {
    label: 'Does it animate on first paint?',
    content: 'No. Panels open on the server or on mount show at once.'
  }
]
</script>

<template>
  <UAccordion
    :items="items"
    :default-value="['0']"
    :ui="{
      panel: 'transition-[height,opacity] duration-500 data-starting-style:opacity-0 data-ending-style:opacity-0',
      trailingIcon: 'duration-500'
    }"
  />
</template>
