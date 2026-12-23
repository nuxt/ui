<script setup lang="ts">
import type { TabsItem, ChangeDetails, TabsValueChangeReason } from '@nuxt/ui'

const items: TabsItem[] = [
  {
    label: 'Draft',
    icon: 'i-lucide-pencil',
    value: 'draft'
  },
  {
    label: 'Preview',
    icon: 'i-lucide-eye',
    value: 'preview'
  }
]

const active = ref<string | null>('draft')
const saved = ref(false)
const toast = useToast()

function onValueChange(value: string | null, details: ChangeDetails<TabsValueChangeReason>) {
  if (value === 'preview' && !saved.value) {
    details.cancel()

    toast.add({ title: 'Save your draft first', description: `The change came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <div class="flex flex-col items-start gap-4">
    <UCheckbox v-model="saved" label="Draft saved" />

    <UTabs v-model="active" :items="items" :panel="false" aria-label="Editor" @value-change="onValueChange" />
  </div>
</template>
