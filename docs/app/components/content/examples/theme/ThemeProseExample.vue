<script setup lang="ts">
import { Markdown } from '@comark/vue'

const ui = {
  prose: {
    p: { root: 'my-2.5 text-sm/6' },
    li: { root: 'my-0.5 text-sm/6' },
    ul: { root: 'my-2.5' },
    ol: { root: 'my-2.5' },
    h1: { root: 'text-xl mb-4' },
    h2: { root: 'text-lg mt-6 mb-3' },
    h3: { root: 'text-base mt-4 mb-2' },
    h4: { root: 'text-sm mt-3 mb-1.5' },
    code: { root: 'text-xs' },
    pre: { root: 'my-2.5', base: 'text-xs/5' },
    table: { root: 'my-2.5' },
    hr: { root: 'my-5' }
  }
}

const value = `## Getting started

This is a paragraph with a **tighter typographic scale** applied through the \`Theme\` component.

- First item
- Second item
- Third item

> The spacing and font sizes are smaller than the defaults, making it ideal for compact content areas.`
</script>

<template>
  <UTheme :ui="ui">
    <Markdown :value="value" class="*:first:mt-0 *:last:mb-0" />
  </UTheme>
</template>
