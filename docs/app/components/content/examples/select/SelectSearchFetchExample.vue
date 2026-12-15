<script setup lang="ts">
import { refDebounced } from '@vueuse/core'

const value = ref<string | null>(null)
const query = ref('')
const search = refDebounced(query, 200)

const { data: users, status } = await useLazyFetch('https://dummyjson.com/users/search', {
  key: 'select-users-search',
  query: { q: search, limit: 10, select: 'firstName,lastName' },
  transform: (data: { users: { id: number, firstName: string, lastName: string }[] }) => {
    return data.users.map(user => ({ label: `${user.firstName} ${user.lastName}`, value: String(user.id) }))
  }
})
</script>

<template>
  <USelect
    v-model="value"
    v-model:query="query"
    :items="users"
    aria-label="User"
    :filter="false"
    :status="status === 'pending' ? 'loading' : status === 'error' ? 'error' : 'idle'"
    :input="{ placeholder: 'Search users…' }"
    placeholder="Select user"
    icon="i-lucide-user"
    class="w-48"
  >
    <template #empty="{ query: text, loading }">
      {{ loading ? 'Searching…' : `No user matches “${text}”` }}
    </template>
  </USelect>
</template>
