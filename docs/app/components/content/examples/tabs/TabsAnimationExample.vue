<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

const items: TabsItem[] = [
  {
    label: 'Overview',
    content: 'The launch is on track for Friday, with 4 of 6 tasks done.'
  },
  {
    label: 'Activity',
    content: 'Inès deployed to production and Kofi left a review.'
  },
  {
    label: 'Settings',
    content: 'Rename the project, transfer it to another team or archive it.'
  }
]
</script>

<template>
  <UTabs
    :items="items"
    aria-label="Project"
    class="w-full"
    :ui="{
      root: 'grid overflow-hidden',
      panel: [
        'col-start-1 row-start-2 transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none',
        'data-starting-style:opacity-0 data-ending-style:opacity-0',
        'data-[activation-direction=right]:data-starting-style:translate-x-4 data-[activation-direction=right]:data-ending-style:-translate-x-4',
        'data-[activation-direction=left]:data-starting-style:-translate-x-4 data-[activation-direction=left]:data-ending-style:translate-x-4'
      ]
    }"
  />
</template>
