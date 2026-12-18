<script setup lang="ts">
import type { NavigationMenuItem, SidebarProps } from '@nuxt/ui'

// Ignore the props for the example
defineProps<Pick<SidebarProps, 'variant' | 'collapsible' | 'side'>>()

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
  <div
    class="flex flex-1"
    :class="[
      variant === 'inset' && 'bg-soft',
      side === 'end' && 'flex-row-reverse'
    ]"
  >
    <USidebar
      v-model:open="open"
      :variant="variant"
      :collapsible="collapsible"
      :side="side"
      :ui="{
        container: 'h-full'
      }"
    >
      <template #header>
        <UIcon name="i-logos-nuxt-icon" class="size-8" />
      </template>

      <UNavigationMenu
        :items="items"
        orientation="vertical"
        square
        :ui="{ link: 'overflow-hidden' }"
      />
    </USidebar>

    <USidebarInset>
      <UNavbar
        v-model:open="open"
        :toggle="collapsible !== 'none' && (side === 'end' ? { icon: 'i-lucide-panel-right' } : true)"
        :toggle-side="side"
        :class="variant === 'floating' && 'border-b-0'"
      />

      <div class="flex-1 p-4">
        <Placeholder class="size-full" />
      </div>
    </USidebarInset>
  </div>
</template>
