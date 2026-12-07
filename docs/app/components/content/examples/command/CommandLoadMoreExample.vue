<script setup lang="ts">
const page = ref(1)
const posts = ref<{ label: string, value: string }[]>([])

const { status } = await useLazyFetch('https://jsonplaceholder.typicode.com/posts', {
  key: 'command-posts',
  query: { _page: page, _limit: 20 },
  server: false,
  onResponse({ response }) {
    posts.value.push(...(response._data as { id: number, title: string }[]).map(post => ({ label: post.title, value: String(post.id) })))
  }
})

function onLoadMore() {
  if (status.value !== 'pending' && page.value < 5) {
    page.value++
  }
}
</script>

<template>
  <UCommand
    :items="posts"
    :status="status === 'pending' ? 'loading' : status === 'error' ? 'error' : undefined"
    class="flex-1 h-80"
    @load-more="onLoadMore"
  >
    <template #status="{ loading, count }">
      {{ loading ? 'Loading more posts...' : `${count} posts` }}
    </template>
  </UCommand>
</template>
