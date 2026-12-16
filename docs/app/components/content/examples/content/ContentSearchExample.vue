<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const { data: files } = useLazyAsyncData('content-search-example', () => queryCollectionSearchSections('docs', {
  ignoredTags: ['style']
}), {
  server: false
})

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const query = ref('')
</script>

<template>
  <ClientOnly>
    <LazyUContentSearch
      v-model:query="query"
      open
      :filter="{ autofocus: false }"
      :files="files"
      :navigation="navigation"
    />
  </ClientOnly>
</template>
