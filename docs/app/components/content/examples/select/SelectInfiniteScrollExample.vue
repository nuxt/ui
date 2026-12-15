<script setup lang="ts">
type UserResponse = {
  users: { firstName: string }[]
  total: number
}

const skip = ref(0)
const total = ref(0)
const users = ref<string[]>([])

const { status, execute } = await useLazyFetch('https://dummyjson.com/users?limit=10&select=firstName', {
  key: 'select-users-infinite-scroll',
  query: { skip },
  onResponse({ response }) {
    const data = response._data as UserResponse
    total.value = data.total
    users.value = [...users.value, ...data.users.map(user => user.firstName)]
  },
  immediate: false
})

function onOpen() {
  if (!users.value.length) {
    execute()
  }
}

function onLoadMore() {
  if (status.value !== 'pending' && users.value.length < total.value) {
    skip.value += 10
  }
}
</script>

<template>
  <USelect
    placeholder="Select user"
    :items="users"
    aria-label="User"
    :status="status === 'pending' ? 'loading' : 'idle'"
    class="w-48"
    @update:open="onOpen"
    @load-more="onLoadMore"
  >
    <template #status="{ loading, count }">
      {{ loading ? 'Loading…' : `${count} of ${total} users` }}
    </template>
  </USelect>
</template>
