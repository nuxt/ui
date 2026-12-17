<script setup lang="ts">
const route = useRoute()
const appConfig = useAppConfig()

const { components, groups, items } = useNavigation()

useHead({
  title: 'Nuxt UI - Playground',
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'description', content: 'Explore and test all Nuxt UI components in an interactive environment' }
  ],
  htmlAttrs: {
    lang: 'en',
    dir: computed(() => appConfig.dir)
  }
})

provide('components', components)
</script>

<template>
  <UApp :toaster="appConfig.toaster" :dir="appConfig.dir">
    <div class="flex h-svh overflow-hidden">
      <PlaygroundSidebar :items="items" :components="components" />

      <NuxtPage v-if="route.path.startsWith('/components/sidebar')" />
      <div v-else class="relative flex flex-col flex-1 min-w-0">
        <div
          class="flex flex-col flex-1 overflow-y-auto p-(--ui-gutter)"
          :class="[
            (route.path.startsWith('/components') || route.path === '/colors' || route.path === '/tokens') && 'mt-16',
            route.path.startsWith('/components/scroll-area') && 'p-0!'
          ]"
        >
          <div class="flex flex-col items-center justify-center min-h-full shrink-0">
            <NuxtPage />
          </div>
        </div>
      </div>

      <PlaygroundSearch :groups="groups" />
    </div>
  </UApp>
</template>
