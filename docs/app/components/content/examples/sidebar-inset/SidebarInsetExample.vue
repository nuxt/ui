<script setup lang="ts">
import type { NavigationMenuItem, SidebarProps } from '@nuxt/ui'

// Ignore the props for the example
defineProps<Pick<SidebarProps, 'variant' | 'collapsible'>>()

const open = ref(true)

const items: NavigationMenuItem[] = [{
  label: 'Home',
  icon: 'i-lucide-house',
  active: true
}, {
  label: 'Inbox',
  icon: 'i-lucide-inbox',
  badge: '4'
}, {
  label: 'Contacts',
  icon: 'i-lucide-users'
}]
</script>

<template>
  <div class="flex flex-1" :class="variant === 'inset' && 'bg-soft'">
    <USidebar
      v-model:open="open"
      :variant="variant"
      :collapsible="collapsible"
      :ui="{ container: 'h-full' }"
    >
      <template #default="{ state }">
        <UNavigationMenu :collapsed="state === 'collapsed'" :items="items" orientation="vertical" />
      </template>
    </USidebar>

    <USidebarInset>
      <UNavbar v-model:open="open" title="Home" />

      <div class="flex-1 p-4">
        <Placeholder class="size-full" />
      </div>
    </USidebarInset>
  </div>
</template>
