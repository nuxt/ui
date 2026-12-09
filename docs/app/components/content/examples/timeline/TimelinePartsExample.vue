<script setup lang="ts">
import { Timeline, TimelineItem, TimelineContainer, TimelineMarker, TimelineConnector, TimelineWrapper, TimelineTime, TimelineTitle, TimelineDescription } from '@nuxt/ui/timeline'

const commits = [{
  sha: '3f00c47',
  message: 'docs: rewrite the introduction',
  author: 'benjamincanac',
  time: '2h ago',
  datetime: '2025-05-27T11:01:20Z'
}, {
  sha: '03859d7',
  message: 'test(Tabs): update the snapshots',
  author: 'J-Michalek',
  time: '1d ago',
  datetime: '2025-05-26T19:30:14Z'
}, {
  sha: 'f5d1470',
  message: 'docs(theme): rewrite pages',
  author: 'benjamincanac',
  time: '2d ago',
  datetime: '2025-05-25T14:58:55Z'
}]
</script>

<template>
  <Timeline size="xs" aria-label="Commits" class="w-96">
    <TimelineItem v-for="(commit, index) in commits" :key="commit.sha" :value="commit.sha">
      <TimelineContainer>
        <TimelineMarker :src="`https://github.com/${commit.author}.png`" :alt="commit.author" loading="lazy" />
        <TimelineConnector v-if="index < commits.length - 1" />
      </TimelineContainer>

      <TimelineWrapper class="flex items-start justify-between gap-2">
        <div>
          <TimelineTitle>{{ commit.message }}</TimelineTitle>
          <TimelineDescription>
            <span class="font-mono">{{ commit.sha }}</span> by {{ commit.author }}
          </TimelineDescription>
        </div>

        <TimelineTime :datetime="commit.datetime" class="shrink-0">
          {{ commit.time }}
        </TimelineTime>
      </TimelineWrapper>
    </TimelineItem>
  </Timeline>
</template>
