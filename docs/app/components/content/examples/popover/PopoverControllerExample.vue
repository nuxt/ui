<script setup lang="ts">
interface Member {
  name: string
  role: 'Owner' | 'Editor' | 'Viewer'
}

const members: Member[] = [
  { name: 'Hollis Grant', role: 'Owner' },
  { name: 'Inès Moreau', role: 'Editor' },
  { name: 'Kofi Mensah', role: 'Viewer' }
]

const toast = useToast()
const popover = useTemplateRef('popover')

async function edit(member: Member, event: MouseEvent) {
  const { reason, returnValue } = await popover.value!.controller.open({ payload: member, anchor: event.currentTarget as HTMLElement })

  toast.add({ title: returnValue ? `${member.name} is now ${returnValue}` : `Closed (${reason})` })
}
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-default">
    <li v-for="member in members" :key="member.name" class="flex items-center gap-3 py-2 text-sm">
      <span class="font-medium text-strong">{{ member.name }}</span>
      <span class="text-muted">{{ member.role }}</span>

      <UButton
        label="Change role"
        color="neutral"
        variant="subtle"
        size="sm"
        :disabled="member.role === 'Owner'"
        :aria-label="`Change the role of ${member.name}`"
        class="ms-auto"
        @click="edit(member, $event)"
      />
    </li>
  </ul>

  <UPopover ref="popover" :content="{ align: 'end' }" :ui="{ content: 'w-56' }">
    <template #title="{ state }">
      {{ (state.payload as Member | undefined)?.name }}
    </template>

    <template #content="{ close }">
      <div class="flex flex-col gap-1.5 p-4">
        <UButton label="Editor" color="neutral" variant="outline" @click="close('Editor')" />
        <UButton label="Viewer" color="neutral" variant="outline" @click="close('Viewer')" />
      </div>
    </template>
  </UPopover>
</template>
