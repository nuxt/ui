<script setup lang="ts">
const { state: users, reload } = useAsyncOptions(async (_query, { signal }) => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users', { signal })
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
  <USelect
    :items="users.items"
    aria-label="User"
    :loading="users.status === 'loading'"
    icon="i-lucide-user"
    placeholder="Select user"
    class="w-48"
    @update:open="onOpen"
  >
    <template #leading="{ item, ui }">
      <UAvatar
        v-if="item"
        v-bind="item.avatar"
        size="3xs"
        :class="ui.leadingAvatar()"
      />
    </template>
  </USelect>
</template>
