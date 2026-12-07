<script setup lang="ts">
type UserResponse = {
  users: { firstName: string }[]
  total: number
}

const skip = ref(0)
const total = ref(Infinity)

const { data, status, execute } = await useLazyFetch('https://dummyjson.com/users?limit=10&select=firstName', {
  key: 'autocomplete-users-load-more',
  query: { skip },
  transform: (data?: UserResponse) => {
    total.value = data?.total ?? 0

    return data?.users.map(user => user.firstName)
  },
  immediate: false
})

const users = ref<string[]>([])

watch(data, () => {
  users.value = [
    ...users.value,
    ...(data.value || [])
  ]
})

function onOpen() {
  if (!users.value?.length) {
    execute()
  }
}

// Runs when the highlight or scrolling reaches the last suggestion
function onLoadMore() {
  if (status.value !== 'pending' && users.value.length < total.value) {
    skip.value += 10
  }
}
</script>

<template>
  <UAutocomplete
    placeholder="Type a name"
    aria-label="User"
    :items="users"
    :filter="false"
    :status="status === 'pending' ? 'loading' : 'idle'"
    @update:open="onOpen"
    @load-more="onLoadMore"
  >
    <template #status="{ loading, count }">
      {{ loading ? 'Loading more…' : `${count} loaded` }}
    </template>
  </UAutocomplete>
</template>
