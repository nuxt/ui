<script setup lang="ts">
type Member = { id: number, name: string, email: string }

const members: Member[] = [
  { id: 1, name: 'Hollis Grant', email: 'hollis@example.com' },
  { id: 2, name: 'Inès Moreau', email: 'ines@example.com' },
  { id: 3, name: 'Kofi Mensah', email: 'kofi@example.com' },
  { id: 4, name: 'Wren Takahashi', email: 'wren@example.com' }
]

const items = members.map(member => ({ value: member, label: member.name, description: member.email }))

// A copy of the item's value, like one loaded from an API
const value = ref<Member | null>({ ...members[1]! })
</script>

<template>
  <USelect
    v-model="value"
    :items="items"
    aria-label="Assignee"
    :item-to-value="(member: Member) => String(member.id)"
    :item-to-label="(member: Member) => member.name"
    :is-item-equal-to-value="(item: Member, member: Member) => item.id === member.id"
    name="assignee"
    placeholder="Unassigned"
    class="w-56"
  />
</template>
