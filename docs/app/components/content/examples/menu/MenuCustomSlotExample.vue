<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const items = [{
  label: 'Profile',
  icon: 'i-lucide-user',
  slot: 'profile' as const
}, {
  label: 'Billing',
  icon: 'i-lucide-credit-card'
}, {
  label: 'Settings',
  icon: 'i-lucide-cog'
}] satisfies MenuItem[]
</script>

<template>
  <UMenu :items="items" :ui="{ content: 'w-48' }">
    <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />

    <template #profile-trailing>
      <UIcon name="i-lucide-badge-check" class="shrink-0 size-(--ui-control-icon-size) text-primary" />
    </template>
  </UMenu>
</template>
