<script setup lang="ts">
import type { CommandPaletteGroup } from '@nuxt/ui'

defineProps<{
  groups: CommandPaletteGroup[]
}>()

const { searchOpen } = usePlaygroundSidebar()

defineShortcuts({
  meta_k: {
    usingInput: true,
    handler: () => {
      searchOpen.value = !searchOpen.value
    }
  }
})
</script>

<template>
  <UModal v-model:open="searchOpen" title="Search" :ui="{ content: 'sm:max-w-3xl h-full sm:h-112' }">
    <template #content>
      <UCommandPalette
        :groups="groups"
        :fuse="{ resultLimit: 100 }"
        close
        @update:model-value="searchOpen = false"
        @update:open="searchOpen = $event"
      />
    </template>
  </UModal>
</template>
