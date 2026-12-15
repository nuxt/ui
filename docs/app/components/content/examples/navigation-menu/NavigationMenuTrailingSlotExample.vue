<script setup lang="ts">
import type { NavigationMenuItem, MenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [{
  type: 'group',
  label: 'Personal',
  items: [{
    label: 'Design System',
    icon: 'i-lucide-folder',
    active: true
  }, {
    label: 'Travel',
    icon: 'i-lucide-folder'
  }]
}, {
  type: 'group',
  label: 'Teams',
  items: [{
    label: 'Engineering',
    icon: 'i-lucide-folder'
  }, {
    label: 'Marketing',
    icon: 'i-lucide-folder'
  }]
}]

const menuItems: MenuItem[] = [
  { label: 'View Project', icon: 'i-lucide-folder-open' },
  { label: 'Share Project', icon: 'i-lucide-share' },
  { type: 'separator' },
  { label: 'Delete Project', icon: 'i-lucide-trash', color: 'error' }
]
</script>

<template>
  <UNavigationMenu
    orientation="vertical"
    :items="items"
    :ui="{ link: 'overflow-hidden has-data-open:before:bg-tint' }"
    class="w-48"
  >
    <template #item-trailing>
      <div class="flex -me-1.5 -my-0.5 translate-x-full rtl:-translate-x-full group-hover:translate-x-0 has-data-open:translate-x-0 transition-transform">
        <UMenu :items="menuItems" size="xs">
          <UButton
            as="div"
            icon="i-lucide-ellipsis"
            aria-label="Project actions"
            color="neutral"
            variant="ghost"
            size="xs"
            class="text-muted hover:text-strong hover:bg-strong/50 data-open:bg-strong/50 me-1.5"
          />
        </UMenu>
      </div>
    </template>
  </UNavigationMenu>
</template>
