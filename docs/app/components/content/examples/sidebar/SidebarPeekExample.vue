<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const open = ref(false)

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
    <UButton
      icon="i-lucide-panel-left"
      color="neutral"
      variant="ghost"
      aria-controls="sidebar-peek"
      :aria-expanded="open"
      :aria-label="open ? 'Close sidebar' : 'Open sidebar'"
      class="fixed top-4 start-4 z-40"
      @click="open = !open"
    />

    <USidebar
      id="sidebar-peek"
      v-model:open="open"
      title="Navigation"
      collapsible="offcanvas"
      peek
      :ui="{
        container: 'h-full',
        header: 'lg:ps-14',
        title: 'transition-opacity duration-150 delay-150 motion-reduce:transition-none group-data-[state=collapsed]/sidebar:opacity-0 group-data-[state=collapsed]/sidebar:transition-none'
      }"
    >
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        :ui="{ link: 'p-1.5 overflow-hidden' }"
      />
    </USidebar>

    <div class="flex-1 flex flex-col">
      <div class="h-(--ui-header-height) shrink-0 border-b border-default" />

      <div class="flex-1 p-4">
        <Placeholder class="size-full" />
      </div>
    </div>
  </div>
</template>
