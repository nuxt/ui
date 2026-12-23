<script setup lang="ts">
const value = ref<string | null>(null)

// Loads once typing pauses, and cancels a request that a newer search replaces
const { state: users, setQuery } = useAsyncOptions(async (query, { signal }) => {
  const response = await fetch(`https://dummyjson.com/users/search?q=${encodeURIComponent(query)}&limit=10&select=firstName,lastName`, { signal })
  if (!response.ok) {
    throw new Error('Could not load users')
  }
  const data: { users: { id: number, firstName: string, lastName: string }[] } = await response.json()

  return data.users.map(user => ({ label: `${user.firstName} ${user.lastName}`, value: String(user.id) }))
}, { immediate: true })
</script>

<template>
  <USelect
    v-model="value"
    :items="users.items"
    aria-label="User"
    :filter="false"
    :status="users.status"
    :input="{ placeholder: 'Search users…' }"
    placeholder="Select user"
    icon="i-lucide-user"
    class="w-48"
    @query-change="setQuery"
  >
    <template #empty="{ query: text, loading }">
      {{ loading ? 'Searching…' : `No user matches “${text}”` }}
    </template>
  </USelect>
</template>
