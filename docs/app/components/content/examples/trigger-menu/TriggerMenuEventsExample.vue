<script setup lang="ts">
import type { TriggerMenuTrigger } from '@nuxt/ui'

const triggers = [{
  char: '#',
  items: ['general', 'random', 'releases', 'support']
}] satisfies TriggerMenuTrigger[]

const message = ref('')
const log = ref<string[]>([])

function onSelect(value: string, details: { trigger: string }) {
  log.value.unshift(`Inserted ${details.trigger}${value}`)
}
</script>

<template>
  <div class="flex flex-col gap-3 w-80">
    <UTriggerMenu
      v-model="message"
      :triggers="triggers"
      placeholder="Type # to link a channel…"
      aria-label="Message"
      @select="onSelect"
      @query-change="query => log.unshift(`Query: ${query}`)"
    />

    <p v-for="(line, index) in log.slice(0, 4)" :key="index" class="text-sm text-muted">
      {{ line }}
    </p>
  </div>
</template>
