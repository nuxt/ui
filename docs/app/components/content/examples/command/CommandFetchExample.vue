<script setup lang="ts">
const query = ref('')

const { data: users, status } = await useLazyFetch('https://jsonplaceholder.typicode.com/users', {
  key: 'command-users',
  query: { q: query },
  transform: (data: { id: number, name: string, email: string }[]) => {
    return data?.map(user => ({ label: user.name, description: user.email, avatar: { src: `https://i.pravatar.cc/120?img=${user.id}`, loading: 'lazy' as const } })) || []
  },
  server: false
})

const items = computed(() => [{
  type: 'group' as const,
  label: query.value ? `Users matching “${query.value}”...` : 'Users',
  items: users.value || []
}])
</script>

<template>
  <UCommand
    v-model:query="query"
    :items="items"
    :filter="false"
    :loading="status === 'pending' || status === 'idle'"
    :status="status === 'error' ? 'error' : undefined"
    class="flex-1 h-80"
  />
</template>
