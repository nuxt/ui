<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const items: AccordionItem[] = [
  {
    label: 'Install the package',
    content: 'Add it with your package manager.'
  },
  {
    label: 'Import the components',
    content: 'They are auto-imported, there is nothing to do.'
  },
  {
    label: 'Publish',
    content: 'This step opens once the others are done.',
    disabled: true
  }
]
</script>

<template>
  <UAccordion multiple :items="items" :default-value="['0']">
    <template #leading="{ index }">
      <span class="text-muted tabular-nums" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
    </template>

    <template #trailing="{ open, disabled }">
      <span class="ms-auto text-xs text-muted font-normal" aria-hidden="true">{{ disabled ? 'Locked' : open ? 'Hide' : 'Show' }}</span>
    </template>
  </UAccordion>
</template>
