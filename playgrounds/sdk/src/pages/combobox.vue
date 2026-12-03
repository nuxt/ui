<script setup lang="ts">
import type { ComboboxItem, ComboboxProps } from '@nuxt/ui'
import { createComboboxController } from '@ui-sdk/vue/combobox'
import theme from '#build/ui/combobox'
import Example from '../components/Example.vue'

const variants = Object.keys(theme.variants.variant) as NonNullable<ComboboxProps['variant']>[]
const sizes = Object.keys(theme.variants.size) as NonNullable<ComboboxProps['size']>[]

const fruits = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']
const vegetables = ['Aubergine', 'Broccoli', 'Carrot', 'Courgette', 'Leek']

const items = [
  { type: 'group', label: 'Fruits', items: fruits },
  { type: 'separator' },
  { type: 'group', label: 'Vegetables', items: vegetables }
] satisfies ComboboxItem[]

const groupsWithSelectAll = items.map(entry => entry.type === 'group' ? { ...entry, selectAll: true } : entry) satisfies ComboboxItem[]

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
  icon: 'i-lucide-circle-arrow-up',
  keywords: ['doing', 'wip']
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
}] satisfies ComboboxItem[]

const many = Array.from({ length: 10000 }, (_, i) => ({ label: `Item ${i + 1}`, value: `item-${i + 1}` }))

const people = ['Leanne Graham', 'Ervin Howell', 'Clementine Bauch', 'Patricia Lebsack', 'Chelsey Dietrich', 'Dennis Schulist', 'Kurtis Weissnat', 'Nicholas Runolfsdottir', 'Glenna Reichert', 'Clementina DuBuque']
  .map((label, index) => ({ label, value: String(index + 1), avatar: { src: `https://i.pravatar.cc/120?img=${index + 1}` } }))

const value = ref<string | null>('Apple')
const values = ref(['Apple', 'Aubergine'])
const status = ref<string | null>('todo')
const cleared = ref<string | null>('Banana')
const collapsed = ref(['Apple', 'Banana', 'Blueberry', 'Grapes', 'Carrot'])
const limited = ref(['Apple'])
const all = ref<string[]>([])
const custom = ref<string | null>(null)
const virtual = ref<string | null>(null)
const inContent = ref<string | null>('Banana')
const inContentMany = ref(['Apple', 'Carrot'])

// Create: the option saves the text, then the item is added and selected
const labels = ref(['Bug', 'Feature', 'Documentation'])
const created = ref<string[]>(['Bug'])

async function onCreate(label: string) {
  await new Promise(resolve => setTimeout(resolve, 800))
  if (label.length > 20) {
    throw new Error('Labels are 20 characters at most.')
  }
  labels.value = [...labels.value, label]
  created.value = [...created.value, label]
}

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

// Load more: a page of 20 each time the last item is reached
const paged = ref(many.slice(0, 20))
const paging = ref(false)

function onLoadMore() {
  if (paging.value || paged.value.length >= 100) {
    return
  }
  paging.value = true
  setTimeout(() => {
    paged.value = many.slice(0, paged.value.length + 20)
    paging.value = false
  }, 500)
}

const submitted = ref('')

function onSubmit(event: Event) {
  submitted.value = JSON.stringify([...new FormData(event.target as HTMLFormElement).entries()])
}

const controller = createComboboxController<string>()
const controlled = ref<string | null>(null)

const logged = ref<string | null>('Apple')
const log = ref<string[]>([])

function onValueChange(next: unknown, details: { reason: string }) {
  log.value = [`value ${JSON.stringify(next)} (${details.reason})`, ...log.value].slice(0, 6)
}

function onOpenChange(open: boolean, details: { reason: string }) {
  log.value = [`open ${open} (${details.reason})`, ...log.value].slice(0, 6)
}

function onQueryChange(text: string, details: { reason: string }) {
  log.value = [`query ${JSON.stringify(text)} (${details.reason})`, ...log.value].slice(0, 6)
}
</script>

<template>
  <Example title="Variants">
    <UCombobox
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
    <UCombobox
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

  <Example title="Single" description="Groups and a separator. An empty value is null. Closing without choosing restores the label.">
    <UCombobox v-model="value" :items="items" placeholder="Pick one" aria-label="Single" class="w-48" />
    <UButton label="Reset to null" color="neutral" variant="outline" @click="value = null" />
    <code class="text-sm text-muted">{{ JSON.stringify(value) }}</code>
  </Example>

  <Example title="Multiple" description="The values are chips. Backspace in the empty input removes the last one, arrows move between them.">
    <UCombobox
      v-model="values"
      multiple
      :items="items"
      placeholder="Pick several"
      aria-label="Multiple"
      class="w-72"
    />
    <UCombobox
      v-model="values"
      multiple
      keep-query
      :items="items"
      placeholder="keep-query"
      aria-label="Keep query"
      class="w-72"
    />
    <code class="text-sm text-muted">{{ JSON.stringify(values) }}</code>
  </Example>

  <Example title="Chips overflow, max selected, select all" description="chips-overflow keeps the chips on one line. max-selected disables the other items. select-all adds an option for the list, and one per group.">
    <UCombobox
      v-model="collapsed"
      multiple
      chips-overflow
      :items="items"
      aria-label="Chips overflow"
      class="w-72"
    >
      <template #chips-overflow="{ count, labels: hidden }">
        <span :title="hidden.join(', ')">+{{ count }}</span>
      </template>
    </UCombobox>
    <UCombobox
      v-model="limited"
      multiple
      :max-selected="2"
      :items="fruits"
      placeholder="Up to 2"
      aria-label="Max selected"
      class="w-64"
    >
      <template #item-trailing="{ maxReached }">
        <span v-if="maxReached" class="text-xs text-muted">Limit reached</span>
      </template>
    </UCombobox>
    <UCombobox
      v-model="all"
      multiple
      select-all
      chips-overflow
      :items="groupsWithSelectAll"
      placeholder="Select all"
      aria-label="Select all"
      class="w-64"
    />
  </Example>

  <Example title="Clear" description="The clear button takes the place of the trigger while there is a value or a text. It empties both and keeps the focus in the input.">
    <UCombobox
      v-model="cleared"
      :items="items"
      clear
      placeholder="Pick one"
      aria-label="Clear"
      class="w-48"
    />
    <UCombobox
      v-model="values"
      multiple
      :items="items"
      :clear="{ icon: 'i-lucide-eraser', label: 'Clear all' }"
      aria-label="Clear options"
      class="w-72"
    />
  </Example>

  <Example title="Items" description="Icons, descriptions, keywords (type &quot;wip&quot;), a disabled item. value-icon shows the icon of the value.">
    <UCombobox
      v-model="status"
      :items="statuses"
      value-icon
      placeholder="Status"
      aria-label="Status"
      class="w-56"
      :ui="{ content: 'min-w-72' }"
    />
    <UCombobox :items="people" placeholder="Assignee" icon="i-lucide-user" aria-label="Assignee" class="w-56">
      <template #leading="{ item, ui }">
        <UAvatar v-if="item" v-bind="item.avatar" size="2xs" :class="ui.leadingAvatar()" />
        <UIcon v-else name="i-lucide-user" :class="ui.leadingIcon()" />
      </template>
    </UCombobox>
  </Example>

  <Example title="Filter and highlight" description="filter=&quot;startsWith&quot;, auto-highlight, and the matched text styled through ui.itemText.">
    <UCombobox :items="fruits" filter="startsWith" placeholder="Starts with" aria-label="Starts with" class="w-48" />
    <UCombobox :items="fruits" auto-highlight placeholder="Type and press Enter" aria-label="Auto highlight" class="w-56" />
    <UCombobox :items="fruits" default-value="Grapes" auto-highlight="always" aria-label="Auto highlight always" class="w-48" />
    <UCombobox :items="[...fruits, ...vegetables]" placeholder="Marks" aria-label="Marks" class="w-48" :ui="{ itemText: '[&_mark]:font-semibold [&_mark]:text-primary' }" />
  </Example>

  <Example title="Create and custom value" description="create adds an option for the text, @create saves it. allow-custom-value takes any text as the value.">
    <UCombobox
      v-model="created"
      multiple
      :create="{ minLength: 2 }"
      :items="labels"
      placeholder="Add or create a label"
      aria-label="Create"
      class="w-72"
      @create="onCreate"
    >
      <template #create="{ query: text, pending, error }">
        <UIcon :name="pending ? 'i-lucide-loader-circle' : 'i-lucide-plus'" :class="['size-5 shrink-0', pending && 'animate-spin']" />
        <span class="flex flex-col">
          {{ pending ? `Creating "${text}"…` : `Create "${text}"` }}
          <span v-if="error" class="text-error text-xs">{{ (error as Error).message }}</span>
        </span>
      </template>
    </UCombobox>
    <UCombobox
      :items="labels"
      create
      placeholder="Create, default look"
      aria-label="Create default"
      class="w-56"
      @create="onCreate"
    />
    <UCombobox
      v-model="custom"
      :items="['Designer', 'Engineer', 'Researcher']"
      allow-custom-value
      placeholder="Type any title"
      aria-label="Custom value"
      class="w-48"
    >
      <template #empty="{ query: text }">
        Press Enter to use "{{ text }}".
      </template>
    </UCombobox>
    <code class="text-sm text-muted">{{ JSON.stringify(custom) }}</code>
  </Example>

  <Example title="Input in the content" description="input-in-content renders a button that shows the value, and the input inside the list.">
    <UCombobox
      v-model="inContent"
      :items="items"
      input-in-content
      clear
      placeholder="Pick one"
      aria-label="Input in the content"
      class="w-48"
    />
    <UCombobox
      v-model="inContentMany"
      multiple
      :items="items"
      :input-in-content="{ placeholder: 'Filter…', icon: 'i-lucide-search' }"
      create
      placeholder="Pick several"
      icon="i-lucide-salad"
      aria-label="Input in the content, multiple"
      class="w-64"
    />
  </Example>

  <Example title="Recent items" description="empty-items shows while the input is empty.">
    <UCombobox
      :items="[...fruits, ...vegetables]"
      :empty-items="[{ type: 'group', label: 'Recent', items: ['Grapes', 'Leek'] }]"
      placeholder="Search"
      aria-label="Recent"
      class="w-48"
    />
  </Example>

  <Example title="Virtualize" description="10000 items, only the rows in view are rendered.">
    <UCombobox
      v-model="virtual"
      :items="many"
      virtualize
      placeholder="Search 10000 items"
      aria-label="Virtualized"
      class="w-56"
    />
  </Example>

  <Example title="Server search and load more" description="v-model:query with :filter=&quot;false&quot; and the status slot. @load-more runs when the last item is reached.">
    <UCombobox
      v-model="user"
      v-model:query="query"
      :items="users"
      :filter="false"
      :loading="loading"
      placeholder="Search a user"
      icon="i-lucide-user"
      aria-label="User"
      class="w-56"
    >
      <template #status="{ loading: searching, count }">
        {{ searching ? 'Searching…' : `${count} users` }}
      </template>
    </UCombobox>
    <UCombobox
      :items="paged"
      :filter="false"
      :status="paging ? 'loading' : 'idle'"
      placeholder="Load more"
      aria-label="Load more"
      class="w-48"
      @load-more="onLoadMore"
    >
      <template #status="{ loading: more, count }">
        {{ more ? 'Loading more…' : `${count} loaded` }}
      </template>
    </UCombobox>
    <code class="text-sm text-muted">query: {{ JSON.stringify(query) }}</code>
  </Example>

  <Example title="Content" description="Positioning, the arrow, the sheet presentation and modal.">
    <UCombobox :items="items" placeholder="Arrow" arrow aria-label="Arrow" class="w-40" />
    <UCombobox :items="items" placeholder="Top end" :content="{ side: 'top', align: 'end' }" aria-label="Top end" class="w-40" />
    <UCombobox :items="items" placeholder="Sheet" presentation="sheet" aria-label="Sheet" class="w-40" />
    <UCombobox :items="items" placeholder="Modal" modal aria-label="Modal" class="w-40" />
    <UCombobox :items="items" placeholder="Wider" aria-label="Wider" class="w-40" :ui="{ content: 'w-72' }" />
  </Example>

  <Example title="States">
    <UCombobox :items="items" placeholder="Disabled" disabled aria-label="Disabled" class="w-40" />
    <UCombobox :items="items" default-value="Apple" read-only aria-label="Read only" class="w-40" />
    <UCombobox :items="items" placeholder="Loading" loading aria-label="Loading" class="w-40" />
    <UCombobox :items="items" placeholder="Highlight" highlight aria-label="Highlight" class="w-40" />
    <UCombobox :items="items" placeholder="Avatar" :avatar="{ src: 'https://github.com/benjamincanac.png' }" aria-label="Avatar" class="w-40" />
    <UCombobox
      :items="items"
      :default-value="['Apple']"
      multiple
      disabled
      aria-label="Disabled chips"
      class="w-48"
    />
  </Example>

  <Example title="Field and form" description="The label of a field names the input. With a name, the value submits with the form, one entry per value with multiple.">
    <form class="flex flex-wrap items-end gap-3" @submit.prevent="onSubmit" @reset="submitted = ''">
      <UField label="Country" description="Where you live.">
        <UCombobox name="country" :items="['France', 'Japan', 'Sweden']" default-value="Japan" required class="w-48" />
      </UField>
      <UField label="Languages">
        <UCombobox name="languages" multiple :items="['English', 'French', 'Japanese']" :default-value="['French']" class="w-64" />
      </UField>
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </form>
    <code class="text-sm text-muted">{{ submitted }}</code>
  </Example>

  <Example title="Controller" description="createComboboxController() drives the combobox from outside.">
    <UCombobox
      v-model="controlled"
      :items="items"
      :controller="controller"
      placeholder="Driven"
      aria-label="Controller"
      class="w-48"
    />
    <UButton label="Open" color="neutral" variant="outline" @click="controller.setOpen(true)" />
    <UButton label="Choose Leek" color="neutral" variant="outline" @click="controller.setValue('Leek')" />
    <UButton label="Type &quot;ap&quot;" color="neutral" variant="outline" @click="controller.setQuery('ap'); controller.focus()" />
    <UButton label="Clear" color="neutral" variant="outline" @click="controller.clear()" />
  </Example>

  <Example title="Events" description="@value-change, @query-change and @open-change run before the v-model updates, with the reason.">
    <UCombobox
      v-model="logged"
      :items="items"
      clear
      placeholder="Pick one"
      aria-label="Events"
      class="w-48"
      @value-change="onValueChange"
      @open-change="onOpenChange"
      @query-change="onQueryChange"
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
