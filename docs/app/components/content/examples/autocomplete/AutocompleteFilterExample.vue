<script setup lang="ts">
import { refDebounced } from '@vueuse/core'

const value = ref('')
const valueDebounced = refDebounced(value, 200)

const { data: users, status, execute } = await useLazyFetch('https://jsonplaceholder.typicode.com/users', {
  key: 'autocomplete-users-search',
  query: { q: valueDebounced },
  transform: (data: { id: number, name: string }[]) => {
    return data?.map(user => ({
      label: user.name,
      value: String(user.id),
      avatar: { src: `https://i.pravatar.cc/120?img=${user.id}`, loading: 'lazy' as const }
    }))
  },
  immediate: false
})

function onOpen() {
  if (!users.value?.length) {
    execute()
  }
}
</script>

<template>
  <UAutocomplete
    v-model="value"
    :items="users"
    :filter="false"
    :status="status === 'pending' ? 'loading' : status === 'error' ? 'error' : 'idle'"
    :loading="status === 'pending'"
    icon="i-lucide-user"
    placeholder="Search a user"
    aria-label="User"
    @update:open="onOpen"
  >
    <template #status="{ status: state, count }">
      {{ state === 'error' ? 'Could not load users.' : state === 'loading' ? 'Searching…' : `${count} users` }}
    </template>
  </UAutocomplete>
</template>
