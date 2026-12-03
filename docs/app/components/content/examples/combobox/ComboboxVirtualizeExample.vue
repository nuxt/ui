<script setup lang="ts">
import type { ComboboxItem } from '@nuxt/ui'

const items: ComboboxItem[] = Array(10000).fill(0).map((_, i) => ({
  label: `Item ${i + 1}`,
  value: `item-${i + 1}`
}))
</script>

<template>
  <UCombobox virtualize :items="items" placeholder="Search 10,000 items" aria-label="Item" class="w-56" />
</template>
