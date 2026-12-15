<script setup lang="ts">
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
  <UCombobox
    :items="users.items"
    :filter="false"
    :status="users.status"
    :loading="users.status === 'loading'"
    placeholder="Search a user"
    aria-label="User"
    @update:open="onOpen"
    @query-change="setQuery"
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
