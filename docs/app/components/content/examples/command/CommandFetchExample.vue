<script setup lang="ts">
// Loads once typing pauses, and cancels a request that a newer search replaces
const { state: users, setQuery } = useAsyncOptions(async (query, { signal }) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users?q=${encodeURIComponent(query)}`, { signal })
  if (!response.ok) {
    throw new Error('Could not load users')
  }
  const data: { id: number, name: string, email: string }[] = await response.json()

  return data.map(user => ({ label: user.name, description: user.email, avatar: { src: `https://i.pravatar.cc/120?img=${user.id}`, loading: 'lazy' as const } }))
}, { immediate: true })

const items = computed(() => [{
  type: 'group' as const,
  label: users.value.query ? `Users matching “${users.value.query}”...` : 'Users',
  items: users.value.items
}])
</script>

<template>
  <UCommand
    :items="items"
    :filter="false"
    :loading="users.status === 'loading'"
    :status="users.status"
    class="flex-1 h-80"
    @query-change="setQuery"
  />
</template>
