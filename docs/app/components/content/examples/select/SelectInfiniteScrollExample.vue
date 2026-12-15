<script setup lang="ts">
const total = ref(0)

// `page` starts at 0, and `loadMore()` asks for the next one while `hasMore` is true
const { state: users, reload, loadMore } = useAsyncOptions(async (_query, { signal, page }) => {
  const response = await fetch(`https://dummyjson.com/users?limit=10&skip=${page * 10}&select=firstName`, { signal })
  const data: { users: { firstName: string }[], total: number } = await response.json()
  total.value = data.total

  return { items: data.users.map(user => user.firstName), hasMore: (page + 1) * 10 < data.total }
})

function onOpen(open: boolean) {
  if (open && !users.value.items.length) {
    reload()
  }
}
</script>

<template>
  <USelect
    placeholder="Select user"
    :items="users.items"
    aria-label="User"
    :status="users.status"
    class="w-48"
    @update:open="onOpen"
    @load-more="loadMore"
  >
    <template #status="{ loading, count }">
      {{ loading ? 'Loading…' : `${count} of ${total} users` }}
    </template>
  </USelect>
</template>
