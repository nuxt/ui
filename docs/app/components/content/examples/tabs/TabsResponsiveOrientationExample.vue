<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

const items: TabsItem[] = [
  {
    label: 'General',
    icon: 'i-lucide-settings',
    content: 'Choose your language, time zone and the page you start on.'
  },
  {
    label: 'Security',
    icon: 'i-lucide-shield',
    content: 'Manage passkeys, signed-in sessions and recovery codes.'
  },
  {
    label: 'Integrations',
    icon: 'i-lucide-plug',
    content: 'Connect your calendar and chat apps to get reminders.'
  }
]

const isWide = useMediaQuery('(min-width: 768px)')
</script>

<template>
  <UTabs
    :items="items"
    :orientation="isWide ? 'vertical' : 'horizontal'"
    variant="link"
    aria-label="Preferences"
    class="w-full"
  />
</template>
