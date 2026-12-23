<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const open = ref(false)
const peek = ref(false)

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
      :aria-expanded="open"
      :aria-label="open ? 'Close sidebar' : 'Open sidebar'"
      class="fixed top-4 inset-s-4 z-40"
      @click="open = !open"
      @pointerenter="peek = true"
      @pointerleave="peek = false"
    />

    <USidebar
      v-model:open="open"
      v-model:peek="peek"
      title="Navigation"
      collapsible="offcanvas"
      resizable
      :ui="{
        container: 'h-full',
        header: 'lg:ps-14'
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
