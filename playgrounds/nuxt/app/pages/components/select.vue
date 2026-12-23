<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'
import { refDebounced } from '@vueuse/core'
import { getAvatarSize } from '@nuxt/ui/utils/size'
import theme from '#build/ui/select'
import type { User } from '~/types'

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
] satisfies SelectItem[]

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
}] satisfies SelectItem[]

const query = ref('')
const queryDebounced = refDebounced(query, 200)

const { data: users, status } = await useFetch('https://jsonplaceholder.typicode.com/users', {
  query: { q: queryDebounced },
  transform: (data: User[]) => {
    return data?.map(user => ({ label: user.name, value: String(user.id), avatar: { src: `https://i.pravatar.cc/120?img=${user.id}` } })) || []
  },
  lazy: true
})

const many = Array.from({ length: 1000 }, (_, i) => ({ label: `item-${i}`, value: `item-${i}` }))

const value = ref('Apple')
const valueMultiple = ref([fruits[0]!, vegetables[0]!])
const statusKey = ref('todo')
const statusKeys = ref(['todo', 'done'])
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple aria-label="Color" />
    <USelect v-model="attrs.size" :items="sizes" multiple aria-label="Size" />
    <USelect v-model="attrs.variant" :items="variants" multiple aria-label="Variant" />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <USelect v-model="value" :items="items" autofocus aria-label="Fruit" v-bind="props" />
    <USelect :default-value="value" :items="items" aria-label="Fruit" v-bind="props" />
    <USelect
      :default-value="value"
      :items="items"
      input
      clear
      aria-label="Fruit"
      v-bind="props"
    />
    <USelect
      v-model="valueMultiple"
      multiple
      placeholder="Multiple"
      :items="items"
      aria-label="Fruits"
      v-bind="props"
    />
    <USelect
      :default-value="valueMultiple"
      multiple
      placeholder="Multiple"
      :items="items"
      input
      clear
      aria-label="Fruits"
      v-bind="props"
    />
    <USelect :default-value="value" :items="items" :content="{ alignItemWithTrigger: true }" aria-label="Fruit" v-bind="props" />
    <USelect placeholder="Highlight" highlight :items="items" aria-label="Highlight" v-bind="props" />
    <USelect placeholder="Disabled" disabled :items="items" aria-label="Disabled" v-bind="props" />
    <USelect placeholder="Required" required :items="items" aria-label="Required" v-bind="props" />
    <USelect placeholder="Search..." icon="i-lucide-search" :items="items" aria-label="Icon" v-bind="props" />
    <USelect placeholder="Search..." trailing-icon="i-lucide-search" :items="items" aria-label="Trailing icon" v-bind="props" />
    <USelect placeholder="Search..." :avatar="{ src: 'https://github.com/benjamincanac.png' }" :items="items" aria-label="Avatar" v-bind="props" />
    <USelect placeholder="Loading..." loading :items="items" aria-label="Loading" v-bind="props" />
    <USelect
      placeholder="Loading..."
      loading
      trailing
      :items="items"
      aria-label="Loading trailing"
      v-bind="props"
    />
    <USelect
      placeholder="Loading..."
      loading
      icon="i-lucide-search"
      trailing-icon="i-lucide-arrow-right"
      :items="items"
      aria-label="Loading icons"
      v-bind="props"
    />
    <USelect
      placeholder="Search status..."
      icon="i-lucide-search"
      trailing-icon="i-lucide-chevrons-up-down"
      :items="statuses"
      :input="{ icon: 'i-lucide-search' }"
      aria-label="Status"
      v-bind="props"
    >
      <template #leading="{ item, ui }">
        <UIcon v-if="item" :name="item.icon" :class="ui.leadingIcon()" />
      </template>
    </USelect>
    <USelect
      v-model:query="query"
      placeholder="Search users..."
      icon="i-lucide-user"
      input
      :filter="false"
      :loading="status === 'pending'"
      :items="users ?? []"
      aria-label="User"
      v-bind="props"
    >
      <template #leading="{ item }">
        <UAvatar v-if="item" :size="getAvatarSize(props?.size)" v-bind="item.avatar" />
      </template>
    </USelect>
    <USelect
      icon="i-lucide-layout-list"
      placeholder="Search virtualized..."
      input
      virtualize
      :items="many"
      aria-label="Virtualized"
      v-bind="props"
    />
    <USelect v-model="statusKey" :items="statuses" aria-label="Status" v-bind="props">
      <template #leading="{ item, ui }">
        <UIcon v-if="item" :name="item.icon" :class="ui.leadingIcon()" />
      </template>
      <template #default="{ modelValue, item }">
        {{ item?.label }} ({{ modelValue }})
      </template>
    </USelect>
    <USelect v-model="statusKeys" :items="statuses" multiple aria-label="Statuses" v-bind="props">
      <template #default="{ item }">
        {{ item.map(i => i.label).join(' + ') }}
      </template>
    </USelect>
  </Matrix>
</template>
