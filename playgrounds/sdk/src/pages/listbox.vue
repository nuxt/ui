<script setup lang="ts">
import type { ListboxItem, ListboxProps } from '@nuxt/ui'
import theme from '#build/ui/listbox'
import Example from '../components/Example.vue'

const sizes = Object.keys(theme.variants.size) as NonNullable<ListboxProps['size']>[]

const fruits = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']
const vegetables = ['Aubergine', 'Broccoli', 'Carrot', 'Courgette', 'Leek']

const items = [
  { type: 'group', label: 'Fruits', items: fruits },
  { type: 'separator' },
  { type: 'group', label: 'Vegetables', items: vegetables }
] satisfies ListboxItem[]

const statuses = [{
  label: 'Backlog',
  value: 'backlog',
  description: 'Identified but not yet prioritized',
  icon: 'i-lucide-circle-help'
}, {
  label: 'Todo',
  value: 'todo',
  description: 'Ready to be worked on',
  icon: 'i-lucide-circle-plus'
}, {
  label: 'In Progress',
  value: 'in_progress',
  description: 'Currently being worked on',
  icon: 'i-lucide-circle-arrow-up'
}, {
  label: 'Done',
  value: 'done',
  description: 'Completed',
  icon: 'i-lucide-circle-check'
}, {
  label: 'Canceled',
  value: 'canceled',
  description: 'Cancelled or rejected',
  icon: 'i-lucide-circle-x',
  disabled: true
}] satisfies ListboxItem[]

const alignments = [
  { label: 'Start', value: 'start', icon: 'i-lucide-text-align-start', mirror: true },
  { label: 'Center', value: 'center', icon: 'i-lucide-text-align-center' },
  { label: 'End', value: 'end', icon: 'i-lucide-text-align-end', mirror: true }
] satisfies ListboxItem[]

const people = ['Leanne Graham', 'Ervin Howell', 'Clementine Bauch', 'Patricia Lebsack', 'Chelsey Dietrich']
  .map((label, index) => ({ label, value: String(index + 1), avatar: { src: `https://i.pravatar.cc/120?img=${index + 1}` } }))

const many = Array.from({ length: 10000 }, (_, i) => ({ label: `Item ${i + 1}`, value: `item-${i + 1}` }))

type Member = { id: number, name: string, email: string }
const members: Member[] = [
  { id: 1, name: 'Hollis Grant', email: 'hollis@example.com' },
  { id: 2, name: 'Ines Moreau', email: 'ines@example.com' },
  { id: 3, name: 'Kofi Mensah', email: 'kofi@example.com' }
]
const memberItems = members.map(member => ({ value: member, label: member.name, description: member.email }))
const member = ref<Member | null>({ ...members[1]! })

const value = ref<string | null>('Apple')
const values = ref(['Apple', 'Aubergine'])
const files = ref(['README.md'])
const status = ref<string | null>('todo')
const virtual = ref<string | null>('item-500')
const shirt = ref<string | null>('M')

const controller = createListboxController<string, true>()
const submitted = ref('')

function onSubmit(event: Event) {
  submitted.value = new URLSearchParams(new FormData(event.currentTarget as HTMLFormElement) as any).toString()
}

const log = ref<string[]>([])

function onValueChange(next: unknown, details: { reason: string }) {
  log.value = [`${JSON.stringify(next)} (${details.reason})`, ...log.value].slice(0, 5)
}

const highlighted = ref<string>()
</script>

<template>
  <Example title="Sizes">
    <UListbox
      v-for="size in sizes"
      :key="size"
      :size="size"
      :items="statuses"
      default-value="todo"
      :aria-label="size"
      class="w-56"
    />
  </Example>

  <Example title="Single" description="Groups and a separator. The selection follows the focus. An empty value is null.">
    <UListbox v-model="value" :items="items" aria-label="Single" class="w-48" />
    <UButton label="Reset to null" color="neutral" variant="outline" @click="value = null" />
    <code class="text-sm text-muted">{{ JSON.stringify(value) }}</code>
  </Example>

  <Example title="Multiple" description="Shift selects a range, Ctrl or ⌘ with A selects every item.">
    <UListbox v-model="values" multiple :items="items" aria-label="Multiple" class="w-48" />
    <code class="text-sm text-muted">{{ JSON.stringify(values) }}</code>
  </Example>

  <Example title="Activation" description="manual: the keys only move the focus. automatic with multiple: a press replaces the selection, Ctrl or ⌘ adds.">
    <UListbox :items="fruits" activation="manual" aria-label="Manual" class="w-48" />
    <UListbox
      v-model="files"
      :items="['README.md', 'package.json', 'tsconfig.json', 'index.ts', 'styles.css']"
      multiple
      activation="automatic"
      aria-label="Files"
      class="w-48"
    />
  </Example>

  <Example title="Deselectable and virtual focus" description="A press on the selected item clears it. With virtual-focus, the focus stays on the list.">
    <UListbox :items="fruits" deselectable default-value="Banana" aria-label="Deselectable" class="w-48" />
    <UListbox :items="fruits" virtual-focus activation="manual" aria-label="Virtual focus" class="w-48" />
  </Example>

  <Example title="Horizontal" description="Left and right arrows, swapped in RTL. loop off stops at the ends.">
    <UListbox v-model="shirt" :items="['XS', 'S', 'M', 'L', 'XL']" orientation="horizontal" :loop="false" aria-label="Size" />
  </Example>

  <Example title="Items" description="Icons, descriptions, a disabled item, mirrored icons and avatars.">
    <UListbox v-model="status" :items="statuses" aria-label="Status" class="w-64" />
    <UListbox :items="alignments" default-value="start" aria-label="Alignment" class="w-40" />
    <UListbox :items="people" aria-label="People" class="w-56" />
  </Example>

  <Example title="Object values" description="item-to-value and is-item-equal-to-value, with a copy of the value.">
    <UListbox
      v-model="member"
      :items="memberItems"
      :item-to-value="(member: Member) => String(member.id)"
      :is-item-equal-to-value="(item: Member, member: Member) => item.id === member.id"
      aria-label="Member"
      class="w-56"
    />
    <code class="text-sm text-muted">{{ JSON.stringify(member) }}</code>
  </Example>

  <Example title="Virtualize" description="10000 items, rows of one height.">
    <UListbox
      v-model="virtual"
      :items="many"
      virtualize
      aria-label="Virtualize"
      class="w-48"
      @highlight="(value) => highlighted = value ?? undefined"
    />
    <code class="text-sm text-muted">{{ highlighted }}</code>
  </Example>

  <Example title="Controller">
    <UButton label="Select all" color="neutral" variant="outline" @click="controller.selectAll()" />
    <UButton label="Clear" color="neutral" variant="outline" @click="controller.clear()" />
    <UButton label="Focus" color="neutral" variant="outline" @click="controller.focus()" />
    <UListbox :controller="controller" :items="fruits" multiple aria-label="Controller" class="w-48" />
  </Example>

  <Example title="States" description="Disabled, read only, loading, empty, highlight.">
    <UListbox :items="fruits" disabled default-value="Apple" aria-label="Disabled" class="w-40" />
    <UListbox :items="fruits" read-only default-value="Apple" aria-label="Read only" class="w-40" />
    <UListbox :items="fruits" loading aria-label="Loading" class="w-40" />
    <UListbox :items="[]" aria-label="Empty" class="w-40" />
    <UListbox :items="fruits" highlight color="error" aria-label="Highlight" class="w-40" />
  </Example>

  <Example title="Form" description="name, required, reset to the default value.">
    <form class="flex items-start gap-3" @submit.prevent="onSubmit">
      <UField label="Toppings">
        <UListbox
          :items="fruits"
          name="fruits"
          multiple
          required
          :default-value="['Banana']"
          class="w-48"
        />
      </UField>
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </form>
    <code class="text-sm text-muted">{{ submitted }}</code>
  </Example>

  <Example title="Events" description="@value-change with its reason.">
    <UListbox :items="fruits" aria-label="Events" class="w-48" @value-change="onValueChange" />
    <ul class="text-sm text-muted">
      <li v-for="(line, index) in log" :key="index">
        {{ line }}
      </li>
    </ul>
  </Example>
</template>
