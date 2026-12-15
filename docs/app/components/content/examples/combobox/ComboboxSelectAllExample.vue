<script setup lang="ts">
import type { ComboboxItem } from '@nuxt/ui'

const items = ref<ComboboxItem[]>([
  { type: 'group', label: 'Americas', items: ['New York', 'Chicago', 'Denver', 'São Paulo'] },
  { type: 'group', label: 'Europe', items: ['London', 'Paris', 'Berlin', 'Madrid'] }
])

const value = ref(['Paris'])
</script>

<template>
  <UCombobox
    v-model="value"
    multiple
    :select-all="{ label: 'Every timezone' }"
    chips-overflow
    :items="items"
    placeholder="Add timezones"
    aria-label="Timezones"
    class="w-72"
  />
</template>
