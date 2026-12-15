<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'

const items = ref(['Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Denmark', 'France', 'Germany', 'Greece', 'Ireland', 'Japan', 'Spain', 'Sweden', 'Switzerland'])

const recent = ref([
  { type: 'group', label: 'Recent', items: ['France', 'Japan'] }
] satisfies SelectItem[])

const value = ref<string | null>(null)
</script>

<template>
  <USelect
    v-model="value"
    :items="items"
    aria-label="Country"
    :empty-items="recent"
    input
    placeholder="Select country"
    class="w-48"
  />
</template>
