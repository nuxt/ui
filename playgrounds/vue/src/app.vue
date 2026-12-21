<script setup lang="ts">
import { reactive } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const appConfig = useAppConfig()

appConfig.dir = ref('ltr')
appConfig.toaster = reactive({
  position: 'bottom-end' as const,
  expand: true,
  duration: 5000
})

useHead({
  title: 'Nuxt UI - Playground',
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'description', content: 'Explore and test all Nuxt UI components in an interactive environment' }
  ],
  htmlAttrs: {
    dir: computed(() => appConfig.dir as 'ltr' | 'rtl')
  }
})

const { components, groups, items } = useNavigation()

provide('components', components)

provideLocale(undefined, { dir: () => appConfig.dir as 'ltr' | 'rtl' })
</script>

<template>
  <Suspense>
    <div class="flex h-svh overflow-hidden">
      <PlaygroundSidebar :items="items" :components="components" />

      <RouterView v-if="route.path.startsWith('/components/sidebar')" />
      <USidebarInset v-else>
        <div
          class="flex flex-col items-center justify-center-safe flex-1 overflow-y-auto overscroll-none p-(--ui-gutter)"
          :class="[
            (route.path.startsWith('/components') || route.path === '/colors' || route.path === '/tokens') && 'mt-16',
            route.path.startsWith('/components/scroll-area') && 'p-0!'
          ]"
        >
          <RouterView />
        </div>
      </USidebarInset>

      <PlaygroundSearch :groups="groups" />
    </div>
  </Suspense>

  <UToaster v-bind="appConfig.toaster" />
</template>
