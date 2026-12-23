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

provideLocale(undefined, { dir: () => appConfig.dir as 'ltr' | 'rtl' })
</script>

<template>
  <div class="flex h-svh overflow-hidden">
    <PlaygroundSidebar :items="items" :components="components" />

    <NuxtPage v-if="route.path.startsWith('/components/sidebar')" />
    <USidebarInset v-else>
      <div
        class="flex flex-col items-center justify-center-safe flex-1 overflow-y-auto overscroll-none p-(--ui-gutter)"
        :class="[
          (route.path.startsWith('/components') || route.path === '/colors' || route.path === '/tokens') && 'mt-16',
          route.path.startsWith('/components/scroll-area') && 'p-0!'
        ]"
      >
        <NuxtPage />
      </div>
    </USidebarInset>

    <PlaygroundSearch :groups="groups" />
  </div>

  <UToaster v-bind="appConfig.toaster" />
</template>
