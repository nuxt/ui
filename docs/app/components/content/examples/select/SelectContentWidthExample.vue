<script setup lang="ts">
const value = ref<string | null>(null)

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
  <USelect
    v-model="value"
    :items="users.items"
    aria-label="User"
    placeholder="Select user"
    :ui="{ content: 'min-w-fit' }"
    class="w-48"
    @update:open="onOpen"
  >
    <template #item-label="{ item }">
      {{ item.label }}

      <span class="text-muted">
        {{ item.email }}
      </span>
    </template>
  </USelect>
</template>
