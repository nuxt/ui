<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const items: TimelineItem[] = [{
  time: 'Mar 15, 2025',
  status: 'complete',
  title: 'Project Kickoff',
  icon: 'i-lucide-rocket',
  value: 'kickoff'
}, {
  time: 'Mar 22, 2025',
  status: 'complete',
  title: 'Design Phase',
  icon: 'i-lucide-palette',
  value: 'design'
}, {
  time: 'Mar 29, 2025',
  status: 'current',
  title: 'Development Sprint',
  icon: 'i-lucide-code',
  value: 'development'
}, {
  time: 'Apr 5, 2025',
  status: 'upcoming',
  title: 'Testing & Deployment',
  icon: 'i-lucide-check-circle',
  value: 'deployment'
}]
</script>

<template>
  <UTimeline
    :items="items"
    :ui="{ item: 'even:flex-row-reverse even:-translate-x-[calc(100%-2rem)] rtl:even:translate-x-[calc(100%-2rem)] even:text-end' }"
    class="translate-x-[calc(50%-1rem)] rtl:-translate-x-[calc(50%-1rem)]"
  />
</template>
