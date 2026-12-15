<script setup lang="ts">
const query = ref('')

const { data: users, status, execute } = await useLazyFetch('https://jsonplaceholder.typicode.com/users', {
  key: 'modal-command-users',
  query: { q: query },
  transform: (data: { id: number, name: string, email: string }[]) => {
    return data?.map(user => ({ label: user.name, description: user.email, avatar: { src: `https://i.pravatar.cc/120?img=${user.id}`, loading: 'lazy' as const } })) || []
  },
  immediate: false
})

const items = computed(() => [{
  type: 'group' as const,
  label: query.value ? `Users matching “${query.value}”...` : 'Users',
  items: users.value || []
}])

function onOpen() {
  if (!users.value?.length) {
    execute()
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
        v-model:query="query"
        :loading="status === 'pending'"
        :items="items"
        :filter="false"
        :input="{ placeholder: 'Search users...' }"
        class="h-80"
      />
    </template>
  </UDialog>
</template>
