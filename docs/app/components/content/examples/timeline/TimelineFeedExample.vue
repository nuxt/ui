<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const events = [
  { title: 'Deployed to production', icon: 'i-lucide-rocket' },
  { title: 'Merged the pull request', icon: 'i-lucide-git-merge' },
  { title: 'Approved the changes', icon: 'i-lucide-check-circle' },
  { title: 'Requested a review', icon: 'i-lucide-eye' },
  { title: 'Opened a pull request', icon: 'i-lucide-git-pull-request' },
  { title: 'Pushed 3 commits', icon: 'i-lucide-git-commit-horizontal' }
]

const count = ref(3)
const busy = ref(false)

const items = computed<TimelineItem[]>(() => events.slice(0, count.value).map((event, index) => ({
  ...event,
  value: String(index),
  time: `${index + 1}h ago`,
  description: 'Click the button below to load more events.'
})))

async function loadMore() {
  busy.value = true
  // Note: This is for demonstration purposes only.
  await new Promise(resolve => setTimeout(resolve, 500))
  count.value = Math.min(count.value + 3, events.length)
  busy.value = false
}
</script>

<template>
  <div class="flex w-96 flex-col items-start gap-4">
    <UTimeline :items="items" feed :busy="busy" aria-label="Activity" />

    <UButton
      v-if="count < events.length"
      label="Load more"
      color="neutral"
      variant="outline"
      :loading="busy"
      @click="loadMore"
    />
  </div>
</template>
