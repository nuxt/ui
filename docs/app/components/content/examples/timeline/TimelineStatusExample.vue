<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const steps = [{
  time: 'Mar 15, 2025',
  datetime: '2025-03-15',
  title: 'Project Kickoff',
  description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.',
  icon: 'i-lucide-rocket',
  value: 'kickoff'
}, {
  time: 'Mar 22, 2025',
  datetime: '2025-03-22',
  title: 'Design Phase',
  description: 'User research and design workshops. Created wireframes and prototypes for user testing.',
  icon: 'i-lucide-palette',
  value: 'design'
}, {
  time: 'Mar 29, 2025',
  datetime: '2025-03-29',
  title: 'Development Sprint',
  description: 'Frontend and backend development. Implemented core features and integrated with APIs.',
  icon: 'i-lucide-code',
  value: 'development'
}, {
  time: 'Apr 5, 2025',
  datetime: '2025-04-05',
  title: 'Testing & Deployment',
  description: 'QA testing and performance optimization. Deployed the application to production.',
  icon: 'i-lucide-check-circle',
  value: 'deployment'
}]

const current = ref(0)

const items = computed<TimelineItem[]>(() => steps.map((step, index) => ({
  ...step,
  status: index < current.value ? 'complete' : index === current.value ? 'current' : 'upcoming'
})))

// Note: This is for demonstration purposes only. Don't do this at home.
onMounted(() => {
  setInterval(() => {
    current.value = (current.value + 1) % steps.length
  }, 2000)
})
</script>

<template>
  <UTimeline :items="items" aria-label="Project" class="w-96" />
</template>
