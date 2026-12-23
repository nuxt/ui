<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const route = useRoute()
const { mobileLinks } = useHeader()
const { navigationByCategory } = useNavigation(navigation!)

const sections = computed(() => mapNavigationSections(navigationByCategory.value))
const openSections = computed(() => sections.value.map((_, index) => String(index)))
</script>

<template>
  <UNavigationMenu orientation="vertical" :items="mobileLinks" class="-mx-2.5" />

  <template v-if="route.path.startsWith('/docs/')">
    <USeparator type="dashed" class="mt-4 mb-6" />

    <div class="flex flex-col gap-2 mb-5.5">
      <FrameworkTabs />
    </div>

    <UNavigationAccordion
      :items="sections"
      :default-value="openSections"
      multiple
      highlight
      class="-mx-2.5 -mt-1.5"
      :ui="{ linkTrailingBadge: 'font-semibold uppercase' }"
    />
  </template>
</template>
