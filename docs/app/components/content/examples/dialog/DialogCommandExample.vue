<script setup lang="ts">
// Loads when the dialog first opens, then once typing pauses, and cancels a request that a newer search replaces
const { state: users, setQuery, reload } = useAsyncOptions(async (query, { signal }) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users?q=${encodeURIComponent(query)}`, { signal })
  if (!response.ok) {
    throw new Error('Could not load users')
  }
  const data: { id: number, name: string, email: string }[] = await response.json()

  return data.map(user => ({ label: user.name, description: user.email, avatar: { src: `https://i.pravatar.cc/120?img=${user.id}`, loading: 'lazy' as const } }))
})

const items = computed(() => [{
  type: 'group' as const,
  label: users.value.query ? `Users matching “${users.value.query}”...` : 'Users',
  items: users.value.items
}])

function onOpen(open: boolean) {
  if (open && !users.value.items.length) {
    reload()
  }
}
</script>

<template>
  <UDialog title="Search users" :trigger="{ shortcut: 'mod+k' }" @update:open="onOpen">
    <UButton
      label="Search users..."
      color="neutral"
      variant="subtle"
      icon="i-lucide-search"
    >
      <template #trailing>
        <UKbd value="mod" />
        <UKbd value="K" />
      </template>
    </UButton>

    <template #content>
      <UCommand
        :items="items"
        :filter="false"
        :loading="users.status === 'loading'"
        :status="users.status"
        :input="{ placeholder: 'Search users...' }"
        class="h-80"
        @query-change="setQuery"
      />
    </template>
  </UDialog>
</template>
