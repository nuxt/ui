<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const items = [{
  time: 'Oct 28, 2026',
  title: 'Version 2.4',
  description: 'Faster search and resumable uploads.',
  icon: 'i-lucide-tag',
  changes: ['Search now matches file contents, not only names.', 'Uploads resume after the connection drops.']
}, {
  time: 'Sep 30, 2026',
  title: 'Version 2.3',
  description: 'Shared links and a new sidebar.',
  icon: 'i-lucide-tag',
  changes: ['Shared links remember the folder they were opened from.', 'The sidebar collapses to icons on narrow screens.']
}, {
  time: 'Aug 26, 2026',
  title: 'Version 2.2',
  description: 'Dark mode follows your system.',
  icon: 'i-lucide-tag',
  changes: ['Dark mode follows the system setting.', 'Avatars are sharper.']
}] satisfies TimelineItem<{ changes: string[] }>[]
</script>

<template>
  <UTimeline :items="items" :as="{ title: 'h3' }" aria-label="Releases" class="w-96">
    <template #description="{ item }">
      <p>{{ item.description }}</p>

      <UCollapsible class="mt-1">
        <UButton
          class="group -ms-2"
          label="Changes"
          color="neutral"
          variant="ghost"
          size="xs"
          trailing-icon="i-lucide-chevron-down"
          :ui="{ trailingIcon: 'group-data-open:rotate-180 transition-transform duration-200' }"
        />

        <template #panel>
          <ul class="list-disc ps-5 py-1">
            <li v-for="change in item.changes" :key="change">
              {{ change }}
            </li>
          </ul>
        </template>
      </UCollapsible>
    </template>
  </UTimeline>
</template>
