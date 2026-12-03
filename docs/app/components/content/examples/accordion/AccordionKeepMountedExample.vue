<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const items = [
  {
    label: 'Reply to this thread',
    icon: 'i-lucide-reply',
    slot: 'reply' as const,
    panel: { keepMounted: true }
  },
  {
    label: 'Formatting',
    icon: 'i-lucide-type',
    content: 'Use **bold**, _italics_ and `code`. Links paste as previews.'
  }
] satisfies AccordionItem[]
</script>

<template>
  <UAccordion :items="items" :default-value="['0']">
    <template #reply-body>
      <UTextarea placeholder="Write a reply..." aria-label="Message" class="w-full" />
    </template>
  </UAccordion>
</template>
