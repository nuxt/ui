<script setup lang="ts">
import { refDebounced } from '@vueuse/core'

const query = ref('')
const queryDebounced = refDebounced(query, 200)

const { data: users, status, execute } = await useLazyFetch('https://jsonplaceholder.typicode.com/users', {
  key: 'combobox-users-search',
  query: { q: queryDebounced },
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
  <UCombobox
    v-model:query="query"
    :items="users"
    :filter="false"
    :status="status === 'pending' ? 'loading' : status === 'error' ? 'error' : 'idle'"
    :loading="status === 'pending'"
    placeholder="Search a user"
    aria-label="User"
    @update:open="onOpen"
  >
    <template #leading="{ item, ui }">
      <UAvatar v-if="item" v-bind="item.avatar" size="3xs" :class="ui.leadingAvatar()" />
      <UIcon v-else name="i-lucide-user" :class="ui.leadingIcon()" />
    </template>

    <template #status="{ status: state, count }">
      {{ state === 'error' ? 'Could not load users.' : state === 'loading' ? 'Searching…' : `${count} users` }}
    </template>
  </UCombobox>
</template>
