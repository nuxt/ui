<script setup lang="ts">
const { data: users, status, execute } = await useLazyFetch('https://jsonplaceholder.typicode.com/users', {
  key: 'typicode-users',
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
    :items="users"
    :loading="status === 'pending'"
    placeholder="Select user"
    aria-label="User"
    @update:open="onOpen"
  >
    <template #leading="{ item, ui }">
      <UAvatar v-if="item" v-bind="item.avatar" size="3xs" :class="ui.leadingAvatar()" />
      <UIcon v-else name="i-lucide-user" :class="ui.leadingIcon()" />
    </template>
  </UCombobox>
</template>
