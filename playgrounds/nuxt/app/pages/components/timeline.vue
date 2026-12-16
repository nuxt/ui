<script lang="ts" setup>
import type { TimelineItem } from '@nuxt/ui'
import theme from '#build/ui/timeline'

const sizes = Object.keys(theme.variants.size)
const colors = Object.keys(theme.variants.color)
const orientations = Object.keys(theme.variants.orientation)

const color = ref(theme.defaultVariants.color)
const size = ref(theme.defaultVariants.size)
const orientation = ref('vertical' as keyof typeof theme.variants.orientation)
const reverse = ref(false)
const feed = ref(false)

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
  description: 'User research and design workshops. Created wireframes and prototypes for user testing',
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

const current = ref('kickoff')

// The steps before the current one are complete, or the ones after it in reverse
const items = computed<TimelineItem[]>(() => {
  const index = steps.findIndex(step => step.value === current.value)

  return steps.map((step, i) => ({
    ...step,
    status: i === index ? 'current' : (reverse.value ? i > index : i < index) ? 'complete' : 'upcoming'
  }))
})
</script>

<template>
  <Navbar>
    <USelect v-model="color" :items="colors" placeholder="Color" />
    <USelect v-model="size" :items="sizes" placeholder="Size" />
    <USelect v-model="orientation" :items="orientations" placeholder="Orientation" />
    <USelect v-model="current" :items="steps.map(step => step.value)" placeholder="Current" />
    <USwitch v-model="reverse" label="Reverse" />
    <USwitch v-model="feed" label="Feed" />
  </Navbar>

  <UTimeline
    :color="color"
    :orientation="orientation"
    :size="size"
    :items="items"
    :feed="feed"
    aria-label="Project"
    class="data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-96 min-h-0"
  />
</template>
