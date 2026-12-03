<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

const items: TabsItem[] = [
  {
    label: 'Inbox',
    icon: 'i-lucide-inbox',
    value: 'inbox',
    content: '3 unread messages.'
  },
  {
    label: 'Drafts',
    icon: 'i-lucide-file',
    value: 'drafts',
    content: '2 drafts, the last one edited yesterday.'
  },
  {
    label: 'Sent',
    icon: 'i-lucide-send',
    value: 'sent',
    content: '12 messages sent this week.'
  }
]

const tabs = useTemplateRef('tabs')
</script>

<template>
  <div class="flex flex-col gap-4 w-full">
    <div class="flex items-center gap-2">
      <UButton label="Show Sent" color="neutral" variant="outline" @click="tabs?.controller.select('sent')" />
      <UButton label="Focus the tabs" color="neutral" variant="outline" @click="tabs?.controller.focus()" />
    </div>

    <UTabs ref="tabs" :items="items" aria-label="Mail" />
  </div>
</template>
