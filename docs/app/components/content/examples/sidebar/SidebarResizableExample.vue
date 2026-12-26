<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { StorageSerializers } from '@vueuse/core'

// Read after hydration so the server and client render the same width
const open = useLocalStorage('sidebar-resizable-open', true, { initOnMounted: true })
// No default to guess from, so read the saved width back as a number
const width = useLocalStorage<number | undefined>('sidebar-resizable-width', undefined, { serializer: StorageSerializers.number, initOnMounted: true })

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
    <USidebar
      v-model:open="open"
      v-model:width="width"
      title="Navigation"
      collapsible="icon"
      resizable
    >
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        :ui="{ link: 'p-1.5 overflow-hidden' }"
      />
    </USidebar>

    <div class="flex-1 flex flex-col">
      <div class="h-(--ui-header-height) shrink-0 flex items-center px-4 border-b border-default">
        <UButton
          icon="i-lucide-panel-left"
          color="neutral"
          variant="ghost"
          aria-label="Toggle sidebar"
          @click="open = !open"
        />
      </div>

      <div class="flex-1 p-4">
        <Placeholder class="size-full" />
      </div>
    </div>
  </div>
</template>
