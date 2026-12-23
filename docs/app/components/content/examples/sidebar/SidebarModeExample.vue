<script setup lang="ts">
import type { NavigationAccordionItem, SidebarProps } from '@nuxt/ui'

// Ignore the props for the example
defineProps<Pick<SidebarProps, 'mode'>>()

const open = ref(true)

const items: NavigationAccordionItem[] = [{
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
    <USidebar v-model:open="open" :mode="mode" title="Navigation">
      <UNavigationAccordion :items="items" />
    </USidebar>

    <USidebarInset>
      <UNavbar v-model:open="open" />

      <div class="flex-1 p-4">
        <Placeholder class="size-full" />
      </div>
    </USidebarInset>
  </div>
</template>
