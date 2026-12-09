<script setup lang="ts">
import type { TriggerMenuTrigger } from '@nuxt/ui'

const triggers = [{
  char: '@',
  // A loader gets the query, and aborts when it changes
  items: async (query: string, { signal }: { signal: AbortSignal }) => {
    const data = await $fetch<{ users: { id: number, firstName: string, lastName: string, image: string }[] }>('https://dummyjson.com/users/search', { query: { q: query, limit: 8 }, signal })
    return data.users.map(user => ({ value: String(user.id), label: `${user.firstName} ${user.lastName}`, avatar: { src: user.image, alt: '', loading: 'lazy' as const } }))
  },
  filter: false
}] satisfies TriggerMenuTrigger[]
</script>

<template>
  <UTriggerMenu :triggers="triggers" placeholder="Type @ to mention someone…" aria-label="Message" class="w-80">
    <template #empty="{ loading, query }">
      {{ loading ? 'Loading…' : `No one found for ${query}` }}
    </template>
  </UTriggerMenu>
</template>
