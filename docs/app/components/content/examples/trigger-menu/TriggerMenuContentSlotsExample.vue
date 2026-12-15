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
</script>

<template>
  <UTriggerMenu :triggers="triggers" placeholder="Type @ to mention someone…" aria-label="Message" class="w-80">
    <template #content-top>
      <p class="px-2 pt-2 text-xs font-medium text-muted">
        People in this channel
      </p>
    </template>

    <template #content-bottom>
      <p class="px-2 py-1.5 border-t border-default text-xs text-muted">
        They get a notification
      </p>
    </template>
  </UTriggerMenu>
</template>
