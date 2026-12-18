<script setup lang="ts">
import type { NuxtError } from '#app'

const { components, groups, items } = useNavigation()

defineProps<{
  error: NuxtError
}>()

provide('components', components)
</script>

<template>
  <UApp>
    <div class="fixed inset-0 flex overflow-hidden">
      <PlaygroundSidebar :items="items" :components="components" />

      <div class="relative flex flex-col flex-1 min-w-0">
        <PlaygroundNavbar class="border-b-0" />

        <UError :error="error" />
      </div>

      <PlaygroundSearch :groups="groups" />
    </div>
  </UApp>
</template>
