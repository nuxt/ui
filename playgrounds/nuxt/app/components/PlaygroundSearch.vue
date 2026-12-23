<script setup lang="ts">
import type { CommandItem } from '@nuxt/ui'

defineProps<{
  groups: CommandItem[]
}>()

const { searchOpen } = usePlaygroundSidebar()

// A page shortcut, so it pauses while the dialog is open: Escape closes it
defineShortcuts({
  'mod+k': () => {
    searchOpen.value = true
  }
})
</script>

<template>
  <UDialog v-model:open="searchOpen" title="Search" class="sm:max-w-3xl h-full sm:h-112">
    <template #content>
      <UCommand
        :items="groups"
        close
        @action="searchOpen = false"
        @update:open="searchOpen = $event"
      />
    </template>
  </UDialog>
</template>
