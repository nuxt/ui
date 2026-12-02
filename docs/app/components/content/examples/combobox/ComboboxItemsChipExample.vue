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

const value = ref(items.value[0])
</script>

<template>
  <UCombobox v-model="value" :items="items">
    <template #leading="{ modelValue, ui }">
      <UChip
        v-if="modelValue"
        v-bind="modelValue.chip"
        inset
        standalone
        size="md"
        :class="ui.itemLeadingChip()"
      />
    </template>
  </UCombobox>
</template>
