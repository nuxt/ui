<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  items: NavigationMenuItem[]
  components: NavigationMenuItem[]
}>()

const { open, searchOpen } = usePlaygroundSidebar()
</script>

<template>
  <USidebar
    v-model:open="open"
    collapsible="icon"
    :ui="{ container: 'bg-soft/25' }"
  >
    <template #header="{ state }">
      <ULink to="/" raw class="text-strong inline-flex" aria-label="Home">
        <Logo class="h-5 w-auto" :collapsed="state === 'collapsed'" />
      </ULink>

      <div v-if="state === 'expanded'" class="flex items-center ms-auto">
        <ThemeDropdown />

        <UColorModeButton />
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
