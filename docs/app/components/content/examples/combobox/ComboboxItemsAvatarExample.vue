<script setup lang="ts">
import type { ComboboxItem } from '@nuxt/ui'

const items = ref([
  {
    label: 'benjamincanac',
    value: 'benjamincanac',
    avatar: {
      src: 'https://github.com/benjamincanac.png',
      alt: 'benjamincanac',
      loading: 'lazy' as const
    }
  },
  {
    label: 'HugoRCD',
    value: 'HugoRCD',
    avatar: {
      src: 'https://github.com/HugoRCD.png',
      alt: 'HugoRCD',
      loading: 'lazy' as const
    }
  },
  {
    label: 'atinux',
    value: 'atinux',
    avatar: {
      src: 'https://github.com/atinux.png',
      alt: 'atinux',
      loading: 'lazy' as const
    }
  },
  {
    label: 'romhml',
    value: 'romhml',
    avatar: {
      src: 'https://github.com/romhml.png',
      alt: 'romhml',
      loading: 'lazy' as const
    }
  }
] satisfies ComboboxItem[])

const value = ref<string | null>('benjamincanac')
</script>

<template>
  <UCombobox v-model="value" :items="items" aria-label="User">
    <template #leading="{ item, ui }">
      <UAvatar v-if="item" v-bind="item.avatar" size="3xs" :class="ui.leadingAvatar()" />
    </template>
  </UCombobox>
</template>
