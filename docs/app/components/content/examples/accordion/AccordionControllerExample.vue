<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const items: AccordionItem[] = [
  {
    value: 'week-1',
    label: 'Week 1: Foundations',
    content: 'Set up your editor, meet the command line and write your first script.'
  },
  {
    value: 'week-2',
    label: 'Week 2: Data and types',
    content: 'Strings, numbers, lists and objects, and how to tell them apart when a program runs.'
  },
  {
    value: 'week-3',
    label: 'Week 3: Control flow',
    content: 'Conditions, loops and functions. The project this week is a small text adventure.'
  },
  {
    value: 'week-4',
    label: 'Week 4: Working with files',
    content: 'Read and write files, parse CSV and JSON, and handle the errors that come with them.'
  },
  {
    value: 'week-5',
    label: 'Week 5: Final project',
    content: 'Build a tool you\'ll use yourself, then present it to the group in a five-minute demo.'
  }
]

const accordion = useTemplateRef('accordion')
const list = useTemplateRef('list')

// Only an item opened by a press scrolls into view, not the ones "Expand all" opens
let pressed: string | undefined

function onOpenChangeComplete(open: boolean, item: AccordionItem) {
  if (open && pressed === item.value) {
    list.value?.querySelectorAll('[data-slot="accordion-item"]')[items.indexOf(item)]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  pressed = undefined
}
</script>

<template>
  <div class="w-full">
    <div class="flex items-center gap-1.5 mb-2">
      <UButton label="Expand all" color="neutral" variant="outline" @click="accordion?.controller.openAll()" />
      <UButton label="Collapse all" color="neutral" variant="outline" @click="accordion?.controller.closeAll()" />
    </div>

    <div ref="list" class="h-64 overflow-y-auto">
      <UAccordion
        ref="accordion"
        multiple
        :items="items"
        @open-change="(open, details, item) => pressed = open && details.reason === 'trigger-press' ? item.value : undefined"
        @open-change-complete="onOpenChangeComplete"
      />
    </div>
  </div>
</template>
