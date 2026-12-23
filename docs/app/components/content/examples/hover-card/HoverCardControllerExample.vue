<script setup lang="ts">
import { HoverCardTrigger } from '@nuxt/ui/hover-card'

interface Person {
  name: string
  handle: string
  bio: string
  avatar: string
}

const people: Person[] = [
  { name: 'Hollis Grant', handle: 'hollis', bio: 'Design engineer on the payments team.', avatar: 'https://i.pravatar.cc/120?img=12' },
  { name: 'Inès Moreau', handle: 'ines', bio: 'Product designer. Leads the checkout redesign.', avatar: 'https://i.pravatar.cc/120?img=47' },
  { name: 'Kofi Mensah', handle: 'kofi', bio: 'Platform engineer. Keeps the build fast.', avatar: 'https://i.pravatar.cc/120?img=33' }
]

const profile = createHoverCardController<Person>()
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-default">
    <li v-for="person in people" :key="person.handle" class="py-2 text-sm text-muted">
      <HoverCardTrigger
        :controller="profile"
        :payload="person"
        :href="`#${person.handle}`"
        class="font-medium text-strong"
      >
        {{ person.name }}
      </HoverCardTrigger>
      commented on the pull request.
    </li>
  </ul>

  <UHoverCard :controller="profile" :content="{ side: 'right', align: 'start' }">
    <template #content="{ state }">
      <div v-if="state.payload" class="flex flex-col gap-2 p-4 w-64">
        <UUser :name="state.payload.name" :description="`@${state.payload.handle}`" :avatar="{ src: state.payload.avatar, loading: 'lazy' }" />

        <p class="text-sm text-muted">
          {{ state.payload.bio }}
        </p>
      </div>
    </template>
  </UHoverCard>
</template>
