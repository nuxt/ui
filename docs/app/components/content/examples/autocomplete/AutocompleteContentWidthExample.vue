<script setup lang="ts">
const { data: users, execute } = await useLazyFetch('https://jsonplaceholder.typicode.com/users', {
  key: 'typicode-users-email',
  transform: (data: { id: number, name: string, email: string }[]) => {
    return data?.map(user => ({
      label: user.name,
      email: user.email,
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
    :items="users"
    icon="i-lucide-user"
    placeholder="Type a name"
    aria-label="User"
    :ui="{ content: 'min-w-fit' }"
    @update:open="onOpen"
  >
    <template #item-trailing="{ item }">
      <span class="text-muted">
        {{ item.email }}
      </span>
    </template>
  </UAutocomplete>
</template>
