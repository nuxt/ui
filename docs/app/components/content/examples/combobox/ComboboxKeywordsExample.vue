<script setup lang="ts">
const { data: users, status, execute } = await useLazyFetch('https://jsonplaceholder.typicode.com/users', {
  key: 'typicode-users-email',
  transform: (data: { id: number, name: string, email: string }[]) => {
    return data?.map(user => ({
      label: user.name,
      email: user.email,
      // The email matches too, without being part of the label
      keywords: [user.email],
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
    :items="users"
    :loading="status === 'pending'"
    value-icon
    icon="i-lucide-user"
    placeholder="Search by name or email"
    aria-label="User"
    class="w-80"
    @update:open="onOpen"
  >
    <template #item-description="{ item }">
      {{ item.email }}
    </template>
  </UCombobox>
</template>
