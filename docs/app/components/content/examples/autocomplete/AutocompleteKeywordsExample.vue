<script setup lang="ts">
const { state: users, reload } = useAsyncOptions(async (_query, { signal }) => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users', { signal })
  const data: { id: number, name: string, email: string }[] = await response.json()

  return data.map(user => ({
    label: user.name,
    email: user.email,
    // The email matches too, without being part of the label
    keywords: [user.email],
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
    :loading="users.status === 'loading'"
    icon="i-lucide-user"
    placeholder="Search by name or email"
    aria-label="User"
    class="w-80"
    @update:open="onOpen"
  >
    <template #item-description="{ item }">
      {{ item.email }}
    </template>
  </UAutocomplete>
</template>
