<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { useMediaQuery } from '@vueuse/core'

// Same breakpoint as the Sidebar
const isDesktop = useMediaQuery('(min-width: 1024px)', { ssrWidth: 1024 })

// Below the breakpoint `open` is the menu, so only the desktop state is kept
const collapsed = useCookie('sidebar-collapsed', { default: () => false })
const open = ref(!collapsed.value)

watch(open, (value) => {
  if (isDesktop.value) {
    collapsed.value = !value
  }
})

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
    <USidebar v-model:open="open" title="Navigation" collapsible="icon">
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        square
        :ui="{ link: 'overflow-hidden' }"
      />
    </USidebar>

    <USidebarInset>
      <UNavbar v-model:open="open" title="Home" />

      <div class="flex-1 p-4">
        <Placeholder class="size-full" />
      </div>
    </USidebarInset>
  </div>
</template>
