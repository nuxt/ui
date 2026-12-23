<script setup lang="ts">
import { Markdown } from '@comark/vue'
import * as proseComponents from '@nuxt/ui/components/prose'

const ui = {
  prose: {
    h2: { root: 'text-primary' },
    blockquote: { root: 'not-italic border-primary' },
    ul: { root: 'marker:text-primary' }
  }
}

const value = `## Getting started

This is a paragraph with headings, lists and quotes styled through the \`Theme\` component.

- First item
- Second item
- Third item

> Only the prose components inside the \`Theme\` component get these classes.`
</script>

<template>
  <UTheme :ui="ui">
    <Markdown :value="value" :components="proseComponents" class="*:first:mt-0 *:last:mb-0" />
  </UTheme>
</template>
