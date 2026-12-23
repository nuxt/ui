<script setup lang="ts">
import type { ListboxItem } from '@nuxt/ui'
import theme from '#build/ui/listbox'

const sizes = Object.keys(theme.variants.size)

const attrs = reactive({
  size: [theme.defaultVariants.size]
})

const value = ref()

const disabled = ref(false)
const loading = ref(false)
const multiple = ref(false)
const virtualize = ref(false)

const virtualItems = Array.from({ length: 1000 }, (_, i) => ({
  value: `item-${i + 1}`,
  label: `Item ${i + 1}`,
  description: `Description for item ${i + 1}`
}))

const items = [
  { type: 'group', label: 'Fruits', items: ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple'] },
  { type: 'separator' },
  { type: 'group', label: 'Vegetables', items: ['Aubergine', 'Broccoli', 'Carrot', 'Courgette', 'Leek'] }
] satisfies ListboxItem[]

watch(multiple, () => {
  value.value = undefined
})
</script>

<template>
  <Navbar>
    <USwitch v-model="disabled" label="Disabled" />
    <USwitch v-model="loading" label="Loading" />
    <USwitch v-model="multiple" label="Multiple" />
    <USwitch v-model="virtualize" label="Virtualize" />
    <USelect v-model="attrs.size" :items="sizes" placeholder="Size" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs" container-class="w-48">
    <UListbox
      :key="`${multiple}`"
      v-model="value"
      :items="virtualize ? virtualItems : items"
      :disabled="disabled"
      :loading="loading"
      :multiple="multiple"
      :virtualize="virtualize"
      aria-label="Produce"
      v-bind="props"
      class="w-full"
    />
  </Matrix>
</template>
