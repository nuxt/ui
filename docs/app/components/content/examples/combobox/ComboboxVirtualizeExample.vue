<script setup lang="ts">
import type { ComboboxItem } from '@nuxt/ui'

const items: ComboboxItem[] = Array(1000).fill(0).map((_, i) => ({
  label: `item-${i}`,
  value: i
}))
</script>

<template>
  <UCombobox virtualize :items="items" class="w-48" />
</template>
