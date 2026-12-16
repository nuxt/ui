<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const items: MenuItem[] = [
  {
    label: 'Team',
    icon: 'i-lucide-users'
  },
  {
    type: 'submenu',
    label: 'Invite users',
    icon: 'i-lucide-user-plus',
    items: [
      {
        label: 'Invite by email',
        icon: 'i-lucide-send-horizontal'
      },
      {
        label: 'Invite by link',
        icon: 'i-lucide-link'
      }
    ]
  },
  {
    label: 'New team',
    icon: 'i-lucide-plus'
  }
]
</script>

<template>
  <UButtonGroup>
    <UButton color="neutral" variant="subtle" label="Settings" />

    <UMenu :items="items">
      <UButton
        color="neutral"
        variant="outline"
        icon="i-lucide-chevron-down"
      />
    </UMenu>
  </UButtonGroup>
</template>
