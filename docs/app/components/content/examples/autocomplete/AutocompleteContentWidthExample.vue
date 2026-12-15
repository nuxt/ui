<script setup lang="ts">
const { state: users, reload } = useAsyncOptions(async (_query, { signal }) => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users', { signal })
  const data: { id: number, name: string, email: string }[] = await response.json()

  return data.map(user => ({
    label: user.name,
    email: user.email,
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
    :items="users.items"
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
