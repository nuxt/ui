<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

const route = useRoute()

// Hash is specified here to prevent the page from scrolling to the top
const items: TabsItem[] = [
  {
    label: 'Overview',
    icon: 'i-lucide-layout-dashboard',
    value: 'overview',
    to: { query: { view: 'overview' }, hash: '#with-links' },
    content: 'The launch is on track for Friday.'
  },
  {
    label: 'Activity',
    icon: 'i-lucide-activity',
    value: 'activity',
    to: { query: { view: 'activity' }, hash: '#with-links' },
    content: '3 pull requests were merged this week.'
  },
  {
    label: 'Members',
    icon: 'i-lucide-users',
    value: 'members',
    to: { query: { view: 'members' }, hash: '#with-links' },
    content: '5 people can edit this project.'
  }
]

const active = computed(() => (route.query.view as string) || 'overview')
</script>

<template>
  <UTabs :model-value="active" :items="items" variant="link" aria-label="Project" class="w-full" />
</template>
