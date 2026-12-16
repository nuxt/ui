<script setup lang="ts">
import { HoverCardTrigger } from '@nuxt/ui/hover-card'

interface Person {
  name: string
  handle: string
  bio: string
}

const people: Person[] = [
  { name: 'Hollis Grant', handle: 'hollis', bio: 'Design engineer on the payments team.' },
  { name: 'Inès Moreau', handle: 'ines', bio: 'Product designer. Leads the checkout redesign.' },
  { name: 'Kofi Mensah', handle: 'kofi', bio: 'Platform engineer. Keeps the build fast.' }
]

const profile = createHoverCardController<Person>()

const open = ref(false)
const clicks = ref(0)
</script>

<template>
  <Navbar />

  <div class="flex flex-col items-center gap-12 py-12 text-sm">
    <div class="flex flex-col items-center gap-2">
      <UHoverCard arrow :content="{ side: 'top' }" to="/components/hover-card">
        Hover me top

        <template #content>
          <div class="w-48 h-16" />
        </template>
      </UHoverCard>

      <div class="flex items-center gap-8">
        <UHoverCard arrow :content="{ side: 'left' }" to="/components/hover-card">
          Hover me left

          <template #content>
            <div class="w-48 h-16" />
          </template>
        </UHoverCard>

        <UHoverCard arrow :content="{ side: 'right' }" to="/components/hover-card">
          Hover me right

          <template #content>
            <div class="w-48 h-16" />
          </template>
        </UHoverCard>
      </div>

      <UHoverCard v-model:open="open" arrow to="/components/hover-card">
        Hover me bottom ({{ open ? 'open' : 'closed' }})

        <template #content>
          <div class="w-48 h-16" />
        </template>
      </UHoverCard>
    </div>

    <p class="text-muted">
      Reviewed by
      <UHoverCard to="/components/hover-card" class="font-medium text-strong">
        @hollis

        <template #content>
          <div class="flex flex-col gap-3 p-4 w-72">
            <UUser name="Hollis Grant" description="@hollis" :avatar="{ src: 'https://i.pravatar.cc/120?img=12' }" />

            <p class="text-muted">
              Design engineer on the payments team.
            </p>

            <ULink to="/components/popover" class="self-start">
              Inside link
            </ULink>
          </div>
        </template>
      </UHoverCard>
      two days ago.
    </p>

    <UHoverCard :delay="0">
      <ULink to="/components/hover-card" class="font-medium">
        ULink in the default slot
      </ULink>

      <template #content>
        <p class="p-4">
          Bound to the link.
        </p>
      </template>
    </UHoverCard>

    <ul class="w-full max-w-sm divide-y divide-default">
      <li v-for="person in people" :key="person.handle" class="py-2 text-muted">
        <HoverCardTrigger :controller="profile" :payload="person" :href="`#${person.handle}`" class="font-medium text-strong">
          {{ person.name }}
        </HoverCardTrigger>
        commented on the pull request.
      </li>
    </ul>

    <UHoverCard :controller="profile" :content="{ side: 'right', align: 'start' }">
      <template #content="{ state }">
        <div v-if="state.payload" class="flex flex-col gap-2 p-4 w-64">
          <UUser :name="state.payload.name" :description="`@${state.payload.handle}`" />

          <p class="text-muted">
            {{ state.payload.bio }}
          </p>
        </div>
      </template>
    </UHoverCard>

    <div class="flex items-center gap-2 p-4 rounded-md ring ring-default cursor-pointer" @click="clicks++">
      <span>Clickable parent ({{ clicks }})</span>

      <UHoverCard to="/components/hover-card">
        @hollis

        <template #content>
          <UButton label="Inside" class="m-4" />
        </template>
      </UHoverCard>
    </div>

    <UHoverCard disabled to="/components/hover-card">
      Disabled

      <template #content>
        <div class="w-48 h-16" />
      </template>
    </UHoverCard>

    <UDialog title="Dialog">
      <UButton label="Open dialog" color="neutral" variant="outline" />

      <template #body>
        <UHoverCard arrow to="/components/hover-card">
          Hover card in dialog

          <template #content>
            <div class="w-48 h-16" />
          </template>
        </UHoverCard>
      </template>
    </UDialog>
  </div>
</template>
