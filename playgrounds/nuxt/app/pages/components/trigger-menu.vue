<script setup lang="ts">
import type { TriggerMenuTrigger } from '@nuxt/ui'
import theme from '#build/ui/trigger-menu'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)
const variants = Object.keys(theme.variants.variant)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size],
  variant: [theme.defaultVariants.variant]
})

const people = [
  { value: 'benjamincanac', label: 'Benjamin Canac', description: '@benjamincanac', avatar: { src: 'https://github.com/benjamincanac.png', alt: '' } },
  { value: 'atinux', label: 'Sébastien Chopin', description: '@atinux', avatar: { src: 'https://github.com/atinux.png', alt: '' } },
  { value: 'romhml', label: 'Romain Hamel', description: '@romhml', avatar: { src: 'https://github.com/romhml.png', alt: '' } },
  { value: 'hywax', label: 'Hywax', description: '@hywax', avatar: { src: 'https://github.com/hywax.png', alt: '' } }
]

const triggers = [{
  char: '@',
  items: people
}, {
  char: '/',
  boundary: 'start',
  items: [
    { type: 'group', label: 'Message', items: [{ value: 'summarize', label: 'Summarize', icon: 'i-lucide-text' }, { value: 'translate', label: 'Translate', icon: 'i-lucide-languages' }] },
    { type: 'separator' },
    { type: 'group', label: 'Status', items: [{ value: 'status', label: 'Status', icon: 'i-lucide-circle-dot', description: 'Set your status', arguments: [{ name: 'status', items: ['online', 'away', 'busy'], required: true }] }] }
  ]
}, {
  char: '#',
  items: ['general', 'random', 'releases', 'v5']
}] satisfies TriggerMenuTrigger[]

// A loader: the query goes to a server, which filters
const users = [{
  char: '@',
  items: async (query: string, { signal }: { signal: AbortSignal }) => {
    const data = await $fetch<{ id: number, name: string }[]>('https://jsonplaceholder.typicode.com/users', { query: { q: query }, signal })
    return data.map(user => ({ value: String(user.id), label: user.name, avatar: { src: `https://i.pravatar.cc/120?img=${user.id}`, alt: '' } }))
  }
}] satisfies TriggerMenuTrigger[]

const value = ref('Hello @')
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UTriggerMenu
      v-model="value"
      :triggers="triggers"
      placeholder="Type @, / or #"
      aria-label="Message"
      class="w-72"
      v-bind="props"
    />
    <UTriggerMenu :triggers="users" placeholder="Loaded people" aria-label="Loaded people" class="w-72" v-bind="props">
      <template #empty="{ query, loading }">
        {{ loading ? 'Loading…' : `No one found for ${query}` }}
      </template>
    </UTriggerMenu>
    <UTriggerMenu
      :triggers="triggers"
      placeholder="With icon"
      icon="i-lucide-at-sign"
      aria-label="With icon"
      class="w-72"
      v-bind="props"
    />
    <UTriggerMenu
      :triggers="triggers"
      placeholder="Highlight"
      highlight
      aria-label="Highlight"
      class="w-72"
      v-bind="props"
    />
    <UTriggerMenu
      :triggers="triggers"
      placeholder="Auto resize"
      auto-resize
      :rows="1"
      :maxrows="4"
      aria-label="Auto resize"
      class="w-72"
      v-bind="props"
    />
    <UTriggerMenu
      :triggers="triggers"
      placeholder="Disabled"
      disabled
      aria-label="Disabled"
      class="w-72"
      v-bind="props"
    />
  </Matrix>
</template>
