<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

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
  <div class="flex flex-1">
    <USidebar v-model:open="open" collapsible="icon" :ui="{ container: 'h-full' }">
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
