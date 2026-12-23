<script setup lang="ts">
// `page` starts at 0, and `loadMore()` asks for the next one while `hasMore` is true
const { state: posts, loadMore } = useAsyncOptions(async (_query, { signal, page }) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page + 1}&_limit=20`, { signal })
  if (!response.ok) {
    throw new Error('Could not load posts')
  }
  const data: { id: number, title: string }[] = await response.json()

  return { items: data.map(post => ({ label: post.title, value: String(post.id) })), hasMore: page < 4 }
}, { immediate: true })
</script>

<template>
  <UCommand
    :items="posts.items"
    :status="posts.status"
    class="flex-1 h-80"
    @load-more="loadMore"
  >
    <template #status="{ loading, count }">
      {{ loading ? 'Loading more posts...' : `${count} posts` }}
    </template>
  </UCommand>
</template>
