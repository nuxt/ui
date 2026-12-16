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

const open = ref(false)
</script>

<template>
  <div class="flex flex-col gap-3 w-80">
    <UTriggerMenu
      v-model:open="open"
      :triggers="triggers"
      shortcut="ctrl+j"
      placeholder="Type @, then Escape and Control J…"
      aria-label="Message"
    />

    <p class="text-sm text-muted">
      {{ open ? 'Open' : 'Closed' }}
    </p>
  </div>
</template>
