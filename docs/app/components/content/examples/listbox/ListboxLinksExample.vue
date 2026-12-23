<script setup lang="ts">
import { Listbox, ListboxItem, ListboxItemIcon, ListboxItemWrapper, ListboxItemLabel } from '@nuxt/ui/listbox'

const pages = [
  { value: 'button', label: 'Button', icon: 'i-lucide-square-mouse-pointer' },
  { value: 'input', label: 'Input', icon: 'i-lucide-text-cursor-input' },
  { value: 'select', label: 'Select', icon: 'i-lucide-list' }
]
const value = ref('button')
</script>

<template>
  <Listbox v-model:value="value" activation="manual" aria-label="Components" class="w-48">
    <ListboxItem v-for="page in pages" :key="page.value" :value="page.value" :label="page.label">
      <template #render="{ props }">
        <a v-bind="props" :href="`#${page.value}`">
          <ListboxItemIcon :name="page.icon" />

          <ListboxItemWrapper>
            <ListboxItemLabel>{{ page.label }}</ListboxItemLabel>
          </ListboxItemWrapper>
        </a>
      </template>
    </ListboxItem>
  </Listbox>
</template>
