<script setup lang="ts">
import type { TriggerMenuTrigger } from '@nuxt/ui'

const triggers = [{
  char: '#',
  items: ['general', 'random', 'releases', 'support']
}] satisfies TriggerMenuTrigger[]

const log = ref<string[]>([])

// The Promise keeps the selection pending: screen readers hear `pending-announcement` after a second
async function onSelect(value: string) {
  log.value.unshift(`Linking #${value}…`)
  await new Promise(resolve => setTimeout(resolve, 2000))
  log.value.unshift(`Linked #${value}`)
}
</script>

<template>
  <div class="flex flex-col gap-3 w-80">
    <UTriggerMenu
      :triggers="triggers"
      pending-announcement="Linking the channel…"
      placeholder="Type # to link a channel…"
      aria-label="Message"
      @select="onSelect"
    />

    <p v-for="(line, index) in log.slice(0, 4)" :key="index" class="text-sm text-muted">
      {{ line }}
    </p>
  </div>
</template>
