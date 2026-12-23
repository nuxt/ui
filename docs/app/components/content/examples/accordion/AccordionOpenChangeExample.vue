<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const items: AccordionItem[] = [
  {
    value: 'account',
    label: 'Account',
    icon: 'i-lucide-user',
    content: 'Your name, email address and profile photo.'
  },
  {
    value: 'security',
    label: 'Security',
    icon: 'i-lucide-shield',
    content: 'Your password, passkeys and two-factor authentication.',
    onOpenChange(open, details) {
      if (!open && !window.confirm('Close the security settings?')) {
        details.cancel()
      }
    }
  },
  {
    value: 'sessions',
    label: 'Sessions',
    icon: 'i-lucide-monitor-smartphone',
    content: 'Devices signed in to your account in the last 30 days.'
  }
]

const value = ref(['security'])
</script>

<template>
  <UAccordion v-model="value" multiple :items="items" />
</template>
