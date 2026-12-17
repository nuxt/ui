<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { useRoute } from '#imports'

defineProps<{
  items: NavigationMenuItem[]
  components: NavigationMenuItem[]
}>()

const route = useRoute()
const { open, searchOpen } = usePlaygroundSidebar()

// Below the sidebar's `lg` breakpoint `open` is the menu, close it on navigation
watch(() => route.fullPath, () => {
  if (!window.matchMedia('(min-width: 64rem)').matches) {
    open.value = false
  }
})
</script>

<template>
  <USidebar
    v-model:open="open"
    collapsible="icon"
    :ui="{ container: 'bg-soft/25' }"
  >
    <template #header="{ state, close }">
      <ULink to="/" raw class="text-strong inline-flex" aria-label="Home">
        <Logo class="h-5 w-auto" :collapsed="state === 'collapsed'" />
      </ULink>

      <div v-if="state === 'expanded'" class="flex items-center ms-auto">
        <ThemeDropdown />

        <UColorModeButton />

        <UButton
          icon="i-lucide-x"
          color="neutral"
          variant="ghost"
          aria-label="Close menu"
          class="lg:hidden"
          @click="close"
        />
      </div>
    </template>

    <template #default="{ state }">
      <UButton
        icon="i-lucide-search"
        :label="state === 'collapsed' ? undefined : 'Search...'"
        color="neutral"
        variant="outline"
        :square="state === 'collapsed'"
        aria-label="Search"
        @click="searchOpen = true"
      >
        <template v-if="state === 'expanded'" #trailing>
          <div class="flex items-center gap-0.5 ms-auto">
            <UKbd value="meta" variant="subtle" />
            <UKbd value="k" variant="subtle" />
          </div>
        </template>
      </UButton>

      <UNavigationMenu :collapsed="state === 'collapsed'" :items="items" orientation="vertical" />

      <USeparator type="dashed" />

      <UNavigationMenu :collapsed="state === 'collapsed'" :items="components" orientation="vertical" />
    </template>
  </USidebar>
</template>
