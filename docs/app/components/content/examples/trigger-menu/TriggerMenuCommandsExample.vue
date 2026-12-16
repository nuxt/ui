<script setup lang="ts">
import type { TriggerMenuTrigger } from '@nuxt/ui'

const triggers = [{
  char: '/',
  boundary: 'start',
  items: [{
    value: 'status',
    label: 'status',
    description: 'Set your status',
    icon: 'i-lucide-circle-dot',
    arguments: [
      { name: 'status', hint: '<status>', required: true, items: ['available', 'busy', 'away'] },
      { name: 'until', hint: '[until]', items: ['30m', '1h', '4h', 'today'], allowCustomValue: false }
    ]
  }, {
    value: 'search',
    label: 'search',
    description: 'Search the messages',
    icon: 'i-lucide-search',
    arguments: [{ name: 'query', hint: '<query>', required: true }]
  }]
}] satisfies TriggerMenuTrigger[]
</script>

<template>
  <UTriggerMenu :triggers="triggers" placeholder="Type / to run a command…" aria-label="Message" class="w-80" />
</template>
