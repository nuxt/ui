<script setup lang="ts">
import { PopoverTrigger } from '@nuxt/ui/popover'

interface Member {
  name: string
  role: 'Owner' | 'Editor' | 'Viewer'
}

const members = ref<Member[]>([
  { name: 'Hollis Grant', role: 'Owner' },
  { name: 'Inès Moreau', role: 'Editor' },
  { name: 'Kofi Mensah', role: 'Viewer' }
])

const toast = useToast()
const popover = createPopoverController<Member>()

function setRole(member: Member | undefined, role: Member['role']) {
  if (member) {
    member.role = role
  }
}

async function editNewest(event: MouseEvent) {
  const member = members.value[members.value.length - 1]!
  const { reason } = await popover.open({ payload: member, anchor: event.currentTarget as HTMLElement })

  toast.add({ title: `${member.name} is ${member.role} (${reason})` })
}
</script>

<template>
  <div class="flex flex-col gap-4 w-full max-w-sm">
    <UButton label="Edit newest member" color="neutral" variant="outline" class="self-start" @click="editNewest" />

    <ul class="divide-y divide-default">
      <li v-for="member in members" :key="member.name" class="flex items-center gap-3 py-2 text-sm">
        <span class="font-medium text-strong">{{ member.name }}</span>
        <span class="text-muted">{{ member.role }}</span>

        <PopoverTrigger
          :controller="popover"
          :payload="member"
          label="Change role"
          color="neutral"
          variant="subtle"
          size="sm"
          :disabled="member.role === 'Owner'"
          :aria-label="`Change the role of ${member.name}`"
          class="ms-auto"
        />
      </li>
    </ul>

    <UPopover :controller="popover" :content="{ align: 'end' }" :ui="{ content: 'w-56' }">
      <template #title="{ state }">
        {{ state.payload?.name }}
      </template>

      <template #content="{ state, close }">
        <div class="flex flex-col gap-1.5 p-4">
          <UButton label="Editor" color="neutral" variant="outline" @click="setRole(state.payload, 'Editor'); close()" />
          <UButton label="Viewer" color="neutral" variant="outline" @click="setRole(state.payload, 'Viewer'); close()" />
        </div>
      </template>
    </UPopover>
  </div>
</template>
