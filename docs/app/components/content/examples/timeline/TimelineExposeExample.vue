<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const items: TimelineItem[] = [{
  time: 'Mar 15, 2025',
  datetime: '2025-03-15',
  title: 'Project Kickoff',
  icon: 'i-lucide-rocket',
  value: 'kickoff',
  status: 'complete'
}, {
  time: 'Mar 22, 2025',
  datetime: '2025-03-22',
  title: 'Design Phase',
  icon: 'i-lucide-palette',
  value: 'design',
  status: 'complete'
}, {
  time: 'Mar 29, 2025',
  datetime: '2025-03-29',
  title: 'Development Sprint',
  icon: 'i-lucide-code',
  value: 'development',
  status: 'current'
}, {
  time: 'Apr 5, 2025',
  datetime: '2025-04-05',
  title: 'Testing & Deployment',
  icon: 'i-lucide-check-circle',
  value: 'deployment',
  status: 'upcoming'
}]

const timeline = useTemplateRef('timeline')
</script>

<template>
  <div class="flex flex-col items-start gap-4">
    <UButtonGroup>
      <UButton
        v-for="item in items"
        :key="item.value"
        :label="item.title"
        color="neutral"
        variant="outline"
        size="sm"
        @click="timeline?.controller.focus(item.value)"
      />
    </UButtonGroup>

    <UTimeline ref="timeline" :items="items" aria-label="Project" class="w-96" />
  </div>
</template>
