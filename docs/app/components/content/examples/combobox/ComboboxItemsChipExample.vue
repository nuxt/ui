<script setup lang="ts">
import type { ComboboxItem } from '@nuxt/ui'

const items = ref([
  {
    label: 'bug',
    value: 'bug',
    chip: {
      color: 'error'
    }
  },
  {
    label: 'feature',
    value: 'feature',
    chip: {
      color: 'success'
    }
  },
  {
    label: 'enhancement',
    value: 'enhancement',
    chip: {
      color: 'info'
    }
  }
] satisfies ComboboxItem[])

const value = ref<string | null>('bug')
</script>

<template>
  <UCombobox v-model="value" :items="items" aria-label="Label">
    <template #leading="{ item, ui }">
      <UChip
        v-if="item"
        v-bind="item.chip"
        inset
        standalone
        size="sm"
        :class="ui.itemLeadingChip()"
      />
    </template>
  </UCombobox>
</template>
