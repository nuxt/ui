<script setup lang="ts">
import type { AutocompleteItem } from '@nuxt/ui'
import { refDebounced } from '@vueuse/core'
import type { User } from '~/types'
import theme from '#build/ui/autocomplete'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)
const variants = Object.keys(theme.variants.variant)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size],
  variant: [theme.defaultVariants.variant]
})

const fruits = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']
const vegetables = ['Aubergine', 'Broccoli', 'Carrot', 'Courgette', 'Leek']

const items = [
  { type: 'group', label: 'Fruits', items: fruits },
  { type: 'separator' },
  { type: 'group', label: 'Vegetables', items: vegetables }
] satisfies AutocompleteItem[]

const statuses = [{
  label: 'Backlog',
  value: 'backlog',
  description: 'Issues that have been identified but not yet prioritized',
  icon: 'i-lucide-circle-help'
}, {
  label: 'Todo',
  value: 'todo',
  description: 'Issues that are ready to be worked on',
  icon: 'i-lucide-circle-plus'
}, {
  label: 'In Progress',
  value: 'in_progress',
  description: 'Issues that are currently being worked on',
  icon: 'i-lucide-circle-arrow-up'
}, {
  label: 'Done',
  value: 'done',
  description: 'Issues that have been completed successfully',
  icon: 'i-lucide-circle-check'
}, {
  label: 'Canceled',
  value: 'canceled',
  description: 'Issues that have been cancelled or rejected',
  icon: 'i-lucide-circle-x'
}] satisfies AutocompleteItem[]

const search = ref('')
const searchDebounced = refDebounced(search, 200)

const { data: users, status } = await useFetch('https://jsonplaceholder.typicode.com/users', {
  query: { q: searchDebounced },
  transform: (data: User[]) => {
    return data?.map(user => ({ value: String(user.id), label: user.name, avatar: { src: `https://i.pravatar.cc/120?img=${user.id}` } })) || []
  },
  lazy: true
})

const value = ref('Apple')
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UAutocomplete v-model="value" :items="items" autofocus v-bind="props" />
    <UAutocomplete :default-value="value" :items="items" v-bind="props" clear />
    <UAutocomplete placeholder="Open on focus" open-on-focus :items="items" v-bind="props" />
    <UAutocomplete placeholder="Inline complete" inline-complete :items="items" v-bind="props" />
    <UAutocomplete placeholder="No trigger" :trailing="false" :items="items" v-bind="props" />
    <UAutocomplete placeholder="Highlight" highlight :items="items" v-bind="props" />
    <UAutocomplete placeholder="Disabled" disabled :items="items" v-bind="props" />
    <UAutocomplete placeholder="Required" required :items="items" v-bind="props" />
    <UAutocomplete placeholder="Search..." icon="i-lucide-search" :items="items" v-bind="props" />
    <UAutocomplete placeholder="Search..." trailing-icon="i-lucide-search" :items="items" v-bind="props" />
    <UAutocomplete placeholder="Search..." :avatar="{ src: 'https://github.com/benjamincanac.png' }" :items="items" v-bind="props" />
    <UAutocomplete placeholder="Loading..." loading :items="items" v-bind="props" />
    <UAutocomplete placeholder="Loading..." loading trailing :items="items" v-bind="props" />
    <UAutocomplete
      placeholder="Loading..."
      loading
      icon="i-lucide-search"
      trailing-icon="i-lucide-arrow-right"
      :items="items"
      v-bind="props"
    />
    <UAutocomplete
      placeholder="Search status..."
      icon="i-lucide-search"
      trailing-icon="i-lucide-chevrons-up-down"
      :items="statuses"
      v-bind="props"
    />
    <UAutocomplete
      v-model="search"
      placeholder="Search users..."
      icon="i-lucide-user"
      :filter="false"
      :items="users"
      :loading="status === 'pending'"
      v-bind="props"
    />
    <UAutocomplete
      icon="i-lucide-layout-list"
      placeholder="Search virtualized..."
      virtualize
      :items="Array(1000).fill(0).map((_, i) => ({ label: `item-${i}`, value: `item-${i}` }))"
      v-bind="props"
    />
  </Matrix>
</template>
