<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const items = [
  {
    label: 'Returns',
    icon: 'i-lucide-undo-2',
    slot: 'returns' as const
  },
  {
    label: 'Refunds',
    icon: 'i-lucide-banknote',
    slot: 'refunds' as const
  },
  {
    label: 'Exchanges',
    icon: 'i-lucide-repeat',
    content: 'Start a return, choose Exchange and pick the new size. Shipping both ways is free.'
  }
] satisfies AccordionItem[]
</script>

<template>
  <div class="w-full">
    <nav aria-label="Jump to" class="flex items-center gap-4 mb-2 text-sm">
      <ULink to="#refund-timeline" external>
        Jump to the refund timeline
      </ULink>
      <ULink to="#return-label" external>
        Print a return label
      </ULink>
    </nav>

    <UAccordion :items="items" hidden-until-found>
      <template #returns-body>
        <p>Return any unused item in its original packaging within 30 days.</p>
        <p id="return-label" class="mt-2">
          To print a return label, open the order and choose Return. The label is free.
        </p>
      </template>

      <template #refunds-body>
        <p>Refunds go back to the card you paid with.</p>
        <p id="refund-timeline" class="mt-2">
          Timeline: we inspect the item within 2 days of receiving it, and your bank shows the refund 5 to 7 business days later.
        </p>
      </template>
    </UAccordion>
  </div>
</template>
