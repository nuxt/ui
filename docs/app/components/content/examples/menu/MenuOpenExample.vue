<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const open = ref(false)

const items: MenuItem[] = [{
  label: 'Profile',
  icon: 'i-lucide-user'
}, {
  label: 'Billing',
  icon: 'i-lucide-credit-card'
}, {
  label: 'Settings',
  icon: 'i-lucide-cog'
}]
</script>

<template>
  <UMenu v-model:open="open" :items="items" :trigger="{ shortcut: 'o' }" :ui="{ content: 'w-48' }">
    <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
  </UMenu>
</template>
