<script setup lang="ts">
const value = ref('')

// Loads once typing pauses, and cancels a request that a newer search replaces
const { state: users, setQuery, reload } = useAsyncOptions(async (query, { signal }) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users?q=${encodeURIComponent(query)}`, { signal })
  if (!response.ok) {
    throw new Error('Could not load users')
  }
  const data: { id: number, name: string }[] = await response.json()

  return data.map(user => ({
    label: user.name,
    value: String(user.id),
    avatar: { src: `https://i.pravatar.cc/120?img=${user.id}`, loading: 'lazy' as const }
  }))
})

function onOpen(open: boolean) {
  if (open && !users.value.items.length) {
    reload()
  }
}
</script>

<template>
  <UAutocomplete
    v-model="value"
    :items="users.items"
    :filter="false"
    :status="users.status"
    :loading="users.status === 'loading'"
    icon="i-lucide-user"
    placeholder="Search a user"
    aria-label="User"
    @update:open="onOpen"
    @value-change="setQuery"
  >
    <template #status="{ status: state, count }">
      {{ state === 'error' ? 'Could not load users.' : state === 'loading' ? 'Searching…' : `${count} users` }}
    </template>
  </UAutocomplete>
</template>
