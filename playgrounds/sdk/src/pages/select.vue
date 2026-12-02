<script setup lang="ts">
import type { SelectItem, SelectProps } from '@nuxt/ui'
import theme from '#build/ui/select'
import Example from '../components/Example.vue'

const variants = Object.keys(theme.variants.variant) as NonNullable<SelectProps['variant']>[]
const sizes = Object.keys(theme.variants.size) as NonNullable<SelectProps['size']>[]

const fruits = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']
const vegetables = ['Aubergine', 'Broccoli', 'Carrot', 'Courgette', 'Leek']

const items = [
  { type: 'group', label: 'Fruits', items: fruits },
  { type: 'separator' },
  { type: 'group', label: 'Vegetables', items: vegetables }
] satisfies SelectItem[]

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
}] satisfies SelectItem[]

const many = Array.from({ length: 10000 }, (_, i) => ({ label: `Item ${i + 1}`, value: `item-${i + 1}` }))

const people = ['Leanne Graham', 'Ervin Howell', 'Clementine Bauch', 'Patricia Lebsack', 'Chelsey Dietrich', 'Dennis Schulist', 'Kurtis Weissnat', 'Nicholas Runolfsdottir', 'Glenna Reichert', 'Clementina DuBuque']
  .map((label, index) => ({ label, value: String(index + 1), avatar: { src: `https://i.pravatar.cc/120?img=${index + 1}` } }))

const value = ref<string | null>('Apple')
const values = ref(['Apple', 'Aubergine'])
const searched = ref<string | null>(null)
const searchedMany = ref(['Banana'])
const status = ref<string | null>('todo')
const virtual = ref<string | null>(null)

// A server search: the list is not filtered here, the results replace it
const query = ref('')
const user = ref<string | null>(null)
const users = ref(people)
const loading = ref(false)
let timeout: ReturnType<typeof setTimeout> | undefined

watch(query, (text) => {
  loading.value = true
  clearTimeout(timeout)
  timeout = setTimeout(() => {
    users.value = people.filter(person => person.label.toLowerCase().includes(text.toLowerCase()))
    loading.value = false
  }, 500)
})

const logged = ref<string | null>('Apple')
const log = ref<string[]>([])

function onValueChange(next: unknown, details: { reason: string }) {
  log.value = [`${JSON.stringify(next)} (${details.reason})`, ...log.value].slice(0, 5)
}
</script>

<template>
  <Example title="Variants">
    <USelect
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      :items="items"
      :placeholder="variant"
      :aria-label="variant"
      class="w-40"
    />
  </Example>

  <Example title="Sizes">
    <USelect
      v-for="size in sizes"
      :key="size"
      :size="size"
      :items="items"
      default-value="Apple"
      icon="i-lucide-apple"
      :aria-label="size"
      class="w-40"
    />
  </Example>

  <Example title="Single" description="Groups and a separator. An empty value is null.">
    <USelect v-model="value" :items="items" placeholder="Pick one" aria-label="Single" class="w-48" />
    <UButton label="Reset to null" color="neutral" variant="outline" @click="value = null" />
    <code class="text-sm text-muted">{{ JSON.stringify(value) }}</code>
  </Example>

  <Example title="Multiple" description="The list stays open as items toggle.">
    <USelect
      v-model="values"
      multiple
      :items="items"
      placeholder="Pick several"
      aria-label="Multiple"
      class="w-64"
    />
    <code class="text-sm text-muted">{{ JSON.stringify(values) }}</code>
  </Example>

  <Example title="Input and clear" description="input adds the search field, off by default. clear adds a button beside the trigger while there is a value.">
    <USelect
      v-model="searched"
      :items="items"
      input
      clear
      placeholder="Search a fruit"
      aria-label="Input and clear"
      class="w-48"
    />
    <USelect
      v-model="searchedMany"
      multiple
      :items="items"
      :input="{ placeholder: 'Filter...', icon: 'i-lucide-search' }"
      :clear="{ icon: 'i-lucide-eraser', label: 'Clear all' }"
      filter="startsWith"
      placeholder="Starts with"
      aria-label="Input options"
      class="w-64"
    />
  </Example>

  <Example title="Items" description="Icons, descriptions, a disabled item and the leading slot.">
    <USelect
      v-model="status"
      :items="statuses"
      :input="{ icon: 'i-lucide-search' }"
      placeholder="Status"
      aria-label="Status"
      class="w-48"
      :ui="{ content: 'min-w-72' }"
    >
      <template #leading="{ item, ui }">
        <UIcon v-if="item" :name="item.icon" :class="ui.leadingIcon()" />
      </template>
    </USelect>
    <USelect :items="people" placeholder="Assignee" icon="i-lucide-user" aria-label="Assignee" class="w-56" />
  </Example>

  <Example title="Virtualize" description="10000 items, only the rows in view are rendered.">
    <USelect
      v-model="virtual"
      :items="many"
      input
      virtualize
      placeholder="Search 10000 items"
      aria-label="Virtualized"
      class="w-56"
    />
  </Example>

  <Example title="Server search" description="v-model:query with :filter=&quot;false&quot;: the results come back after 500ms.">
    <USelect
      v-model="user"
      v-model:query="query"
      :items="users"
      :filter="false"
      :loading="loading"
      :status="loading ? 'loading' : 'idle'"
      input
      placeholder="Search a user"
      icon="i-lucide-user"
      aria-label="User"
      class="w-56"
    />
    <code class="text-sm text-muted">query: {{ JSON.stringify(query) }}</code>
  </Example>

  <Example title="Content" description="Positioning, the arrow, the sheet presentation and modal, which locks scroll.">
    <USelect :items="items" default-value="Carrot" :content="{ alignItemWithTrigger: true }" aria-label="Align item with trigger" class="w-40" />
    <USelect :items="items" placeholder="Arrow" arrow aria-label="Arrow" class="w-40" />
    <USelect :items="items" placeholder="Top end" :content="{ side: 'top', align: 'end' }" aria-label="Top end" class="w-40" />
    <USelect :items="items" placeholder="Sheet" presentation="sheet" aria-label="Sheet" class="w-40" />
    <USelect :items="items" placeholder="Modal" modal aria-label="Modal" class="w-40" />
  </Example>

  <Example title="States">
    <USelect :items="items" placeholder="Disabled" disabled aria-label="Disabled" class="w-40" />
    <USelect :items="items" default-value="Apple" read-only aria-label="Read only" class="w-40" />
    <USelect :items="items" placeholder="Loading" loading aria-label="Loading" class="w-40" />
    <USelect :items="items" placeholder="Highlight" highlight aria-label="Highlight" class="w-40" />
    <USelect :items="items" placeholder="Avatar" :avatar="{ src: 'https://github.com/benjamincanac.png' }" aria-label="Avatar" class="w-40" />
  </Example>

  <Example title="Events" description="@value-change runs before update:modelValue with the reason.">
    <USelect
      v-model="logged"
      :items="items"
      clear
      placeholder="Pick one"
      aria-label="Events"
      class="w-48"
      @value-change="onValueChange"
    />
    <ol class="text-sm text-muted font-mono">
      <li v-for="(line, index) in log" :key="index">
        {{ line }}
      </li>
      <li v-if="!log.length">
        No change yet
      </li>
    </ol>
  </Example>
</template>
