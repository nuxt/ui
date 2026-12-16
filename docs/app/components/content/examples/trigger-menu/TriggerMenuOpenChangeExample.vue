<script setup lang="ts">
import type { TriggerMenuTrigger } from '@nuxt/ui'

const triggers = [{
  char: '@',
  items: [
    { value: 'benjamincanac', label: 'Benjamin Canac' },
    { value: 'atinux', label: 'Sébastien Chopin' },
    { value: 'romhml', label: 'Romain Hamel' }
  ]
}] satisfies TriggerMenuTrigger[]

const log = ref<string[]>([])

function onOpenChange(open: boolean, details: { reason: string, trigger: string | null }) {
  log.value.unshift(`${open ? 'Opening' : 'Closing'} ${details.trigger ?? ''} (${details.reason})`)
}
</script>

<template>
  <div class="flex flex-col gap-3 w-80">
    <UTriggerMenu
      :triggers="triggers"
      placeholder="Type @ to mention someone…"
      aria-label="Message"
      @open-change="onOpenChange"
      @open-change-complete="open => log.unshift(open ? 'Open' : 'Closed')"
      @highlight="value => log.unshift(`Highlighted ${value}`)"
    />

    <p v-for="(line, index) in log.slice(0, 4)" :key="index" class="text-sm text-muted">
      {{ line }}
    </p>
  </div>
</template>
