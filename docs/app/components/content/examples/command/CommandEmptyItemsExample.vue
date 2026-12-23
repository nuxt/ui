<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

const items: CommandItem[] = ['Profile', 'Billing', 'Team', 'Notifications', 'Security', 'Integrations', 'API keys']

const emptyItems: CommandItem[] = [{
  type: 'group',
  label: 'Recent',
  items: [{
    label: 'Billing',
    icon: 'i-lucide-history'
  }, {
    label: 'API keys',
    icon: 'i-lucide-history'
  }]
}]
</script>

<template>
  <UCommand :items="items" :empty-items="emptyItems" class="flex-1 h-60" />
</template>
