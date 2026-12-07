<script setup lang="ts">
import type { AutocompleteItem, AutocompleteProps } from '@nuxt/ui'
import { createAutocompleteController } from '@ui-sdk/vue/autocomplete'
import theme from '#build/ui/autocomplete'
import Example from '../components/Example.vue'

const variants = Object.keys(theme.variants.variant) as NonNullable<AutocompleteProps['variant']>[]
const sizes = Object.keys(theme.variants.size) as NonNullable<AutocompleteProps['size']>[]

const fruits = ['Apple', 'Apricot', 'Banana', 'Blackberry', 'Blueberry', 'Cherry', 'Grapes', 'Mango', 'Pineapple']
const vegetables = ['Aubergine', 'Broccoli', 'Carrot', 'Courgette', 'Leek']

const items = [
  { type: 'group', label: 'Fruits', items: fruits },
  { type: 'separator' },
  { type: 'group', label: 'Vegetables', items: vegetables }
] satisfies AutocompleteItem[]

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
}] satisfies AutocompleteItem[]

const links = [
  { label: 'Combobox', value: 'combobox', icon: 'i-lucide-text-cursor-input', to: '/combobox' },
  { label: 'Select', value: 'select', icon: 'i-lucide-chevrons-up-down', to: '/select' },
  { label: 'UI SDK', value: 'ui-sdk', icon: 'i-lucide-external-link', href: 'https://ui-sdk.dev', target: '_blank' }
] satisfies AutocompleteItem[]

const many = Array.from({ length: 10000 }, (_, i) => ({ label: `Item ${i + 1}`, value: `item-${i + 1}` }))

const people = ['Leanne Graham', 'Ervin Howell', 'Clementine Bauch', 'Patricia Lebsack', 'Chelsey Dietrich', 'Dennis Schulist', 'Kurtis Weissnat', 'Nicholas Runolfsdottir', 'Glenna Reichert', 'Clementina DuBuque']
  .map((label, index) => ({ label, value: String(index + 1), avatar: { src: `https://i.pravatar.cc/120?img=${index + 1}` } }))

const value = ref('Apple')
const cleared = ref('Banana')
const virtual = ref('')

// A server search: the suggestions are not filtered here, the results replace them
const search = ref('')
const users = ref(people)
const loading = ref(false)
let timeout: ReturnType<typeof setTimeout> | undefined

watch(search, (text) => {
  loading.value = true
  clearTimeout(timeout)
  timeout = setTimeout(() => {
    users.value = people.filter(person => person.label.toLowerCase().includes(text.toLowerCase()))
    loading.value = false
  }, 500)
})

// Load more: a page of 20 each time the last suggestion is reached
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

function onFormSubmit(event: Event) {
  submitted.value = JSON.stringify([...new FormData(event.target as HTMLFormElement).entries()])
}

const searched = ref('')

function onSearch(text: string, details: { event?: Event }) {
  details.event?.preventDefault()
  searched.value = text
}

const controller = createAutocompleteController()
const controlled = ref('')

const logged = ref('Apple')
const log = ref<string[]>([])

function onValueChange(next: string, details: { reason: string, item?: { value: string } }) {
  log.value = [`value ${JSON.stringify(next)} (${details.reason}${details.item ? `, item ${details.item.value}` : ''})`, ...log.value].slice(0, 6)
}

function onOpenChange(open: boolean, details: { reason: string }) {
  log.value = [`open ${open} (${details.reason})`, ...log.value].slice(0, 6)
}
</script>

<template>
  <Example title="Variants">
    <UAutocomplete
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
    <UAutocomplete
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

  <Example title="Text" description="The value is the text. Choosing a suggestion writes its label, any text is valid. An empty value is ''.">
    <UAutocomplete v-model="value" :items="items" placeholder="Type anything" aria-label="Text" class="w-48" />
    <UButton label="Reset to ''" color="neutral" variant="outline" @click="value = ''" />
    <code class="text-sm text-muted">{{ JSON.stringify(value) }}</code>
  </Example>

  <Example title="Clear" description="The clear button takes the place of the trigger while there is text. It keeps the focus in the input.">
    <UAutocomplete
      v-model="cleared"
      :items="items"
      clear
      placeholder="Type anything"
      aria-label="Clear"
      class="w-48"
    />
    <UAutocomplete
      :items="items"
      :clear="{ keepMounted: true, color: 'error' }"
      :trailing="false"
      placeholder="Kept mounted, no trigger"
      aria-label="Clear options"
      class="w-56"
    />
  </Example>

  <Example title="Items" description="Icons, descriptions, keywords (type &quot;wip&quot;), a disabled item, avatars, links.">
    <UAutocomplete
      :items="statuses"
      placeholder="Status"
      aria-label="Status"
      class="w-56"
      :ui="{ content: 'min-w-72' }"
    />
    <UAutocomplete :items="people" placeholder="Assignee" icon="i-lucide-user" aria-label="Assignee" class="w-56" />
    <UAutocomplete :items="links" placeholder="Go to" icon="i-lucide-search" aria-label="Go to" class="w-48" />
  </Example>

  <Example title="Filter and highlight" description="filter=&quot;startsWith&quot;, filter=&quot;fuzzy&quot;, auto-highlight, and the matched segments styled through #item-label.">
    <UAutocomplete :items="fruits" filter="startsWith" placeholder="Starts with" aria-label="Starts with" class="w-48" />
    <UAutocomplete :items="fruits" filter="fuzzy" placeholder="Fuzzy, type &quot;bby&quot;" aria-label="Fuzzy" class="w-48" />
    <UAutocomplete :items="fruits" auto-highlight placeholder="Type and press Enter" aria-label="Auto highlight" class="w-56" />
    <UAutocomplete :items="[...fruits, ...vegetables]" placeholder="Marks" aria-label="Marks" class="w-48">
      <template #item-label="{ segments }">
        <template v-for="(segment, index) in segments" :key="index">
          <mark v-if="segment.match" class="bg-transparent font-semibold text-primary">{{ segment.text }}</mark>
          <template v-else>
            {{ segment.text }}
          </template>
        </template>
      </template>
    </UAutocomplete>
  </Example>

  <Example title="Open on focus, inline complete" description="open-on-focus with recent searches in empty-items. inline-complete fills in the first suggestion that starts with the text (type &quot;bl&quot;).">
    <UAutocomplete
      :items="[...fruits, ...vegetables]"
      :empty-items="[{ type: 'group', label: 'Recent', items: ['Grapes', 'Leek'] }]"
      open-on-focus
      placeholder="Focus me"
      aria-label="Open on focus"
      class="w-48"
    />
    <UAutocomplete :items="fruits" inline-complete placeholder="Type &quot;bl&quot;" aria-label="Inline complete" class="w-48" />
  </Example>

  <Example title="Search" description="Enter with no suggestion highlighted runs @submit. submit-on-select submits on a choice.">
    <UAutocomplete
      :items="fruits"
      submit-on-select
      clear
      type="search"
      icon="i-lucide-search"
      placeholder="Search"
      aria-label="Search"
      class="w-56"
      @submit="onSearch"
    />
    <code class="text-sm text-muted">searched: {{ JSON.stringify(searched) }}</code>
  </Example>

  <Example title="Virtualize" description="10000 items, only the rows in view are rendered.">
    <UAutocomplete
      v-model="virtual"
      :items="many"
      virtualize
      placeholder="Search 10000 items"
      aria-label="Virtualized"
      class="w-56"
    />
  </Example>

  <Example title="Server search and load more" description=":filter=&quot;false&quot; with the status slot. @load-more runs when the last suggestion is reached.">
    <UAutocomplete
      v-model="search"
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
    </UAutocomplete>
    <UAutocomplete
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
    </UAutocomplete>
  </Example>

  <Example title="Content" description="Positioning, the arrow, the sheet presentation and modal.">
    <UAutocomplete :items="items" placeholder="Arrow" arrow aria-label="Arrow" class="w-40" />
    <UAutocomplete :items="items" placeholder="Top end" :content="{ side: 'top', align: 'end' }" aria-label="Top end" class="w-40" />
    <UAutocomplete :items="items" placeholder="Sheet" presentation="sheet" aria-label="Sheet" class="w-40" />
    <UAutocomplete :items="items" placeholder="Modal" modal aria-label="Modal" class="w-40" />
    <UAutocomplete :items="items" placeholder="Wider" aria-label="Wider" class="w-40" :ui="{ content: 'w-72' }" />
  </Example>

  <Example title="States">
    <UAutocomplete :items="items" placeholder="Disabled" disabled aria-label="Disabled" class="w-40" />
    <UAutocomplete :items="items" default-value="Apple" read-only aria-label="Read only" class="w-40" />
    <UAutocomplete :items="items" placeholder="Loading" loading aria-label="Loading" class="w-40" />
    <UAutocomplete :items="items" placeholder="Highlight" highlight aria-label="Highlight" class="w-40" />
    <UAutocomplete :items="items" placeholder="Avatar" :avatar="{ src: 'https://github.com/benjamincanac.png' }" aria-label="Avatar" class="w-40" />
  </Example>

  <Example title="Field and form" description="The label of a field names the input. The input is the form control: its text submits under its name.">
    <form class="flex flex-wrap items-end gap-3" @submit.prevent="onFormSubmit" @reset="submitted = ''">
      <UField label="Fruit" description="Any fruit, listed or not.">
        <UAutocomplete name="fruit" :items="fruits" default-value="Mango" required class="w-48" />
      </UField>
      <UButton type="submit" label="Submit" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
    </form>
    <code class="text-sm text-muted">{{ submitted }}</code>
  </Example>

  <Example title="Clickable parent" description="A click inside the suggestions bubbles to a clickable parent.">
    <UCard class="cursor-pointer" @click="log = ['card clicked', ...log].slice(0, 6)">
      <UAutocomplete :items="fruits" placeholder="Inside a card" aria-label="Inside a card" class="w-48" />
    </UCard>
  </Example>

  <Example title="Controller" description="createAutocompleteController() drives the autocomplete from outside.">
    <UAutocomplete
      v-model="controlled"
      :items="items"
      :controller="controller"
      placeholder="Driven"
      aria-label="Controller"
      class="w-48"
    />
    <UButton label="Open" color="neutral" variant="outline" @click="controller.setOpen(true)" />
    <UButton label="Type &quot;ap&quot;" color="neutral" variant="outline" @click="controller.setValue('ap'); controller.focus()" />
    <UButton label="Clear" color="neutral" variant="outline" @click="controller.clear()" />
  </Example>

  <Example title="Events" description="@value-change and @open-change run before the v-model updates, with the reason and the chosen item.">
    <UAutocomplete
      v-model="logged"
      :items="statuses"
      clear
      placeholder="Type anything"
      aria-label="Events"
      class="w-48"
      @value-change="onValueChange"
      @open-change="onOpenChange"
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
