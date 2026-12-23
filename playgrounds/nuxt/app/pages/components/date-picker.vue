<script setup lang="ts">
import theme from '#build/ui/date-picker'

const colors = Object.keys(theme.variants.color)
const variants = Object.keys(theme.variants.variant)
const sizes = Object.keys(theme.variants.size)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  variant: [theme.defaultVariants.variant],
  size: [theme.defaultVariants.size]
})

const value = ref<string | null>('2022-01-10')
const range = ref<[string, string] | null>(['2022-01-10', '2022-01-20'])

const presets = [
  { label: 'Christmas', value: '2022-12-25' as const },
  { label: 'New Year', value: '2023-01-01' as const }
]
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UDatePicker v-model="value" v-bind="props" />
    <UDatePicker v-model="value" clear v-bind="props" />
    <UDatePicker v-model="range" mode="range" :months="2" v-bind="props" />
    <UDatePicker v-model="value" :presets="presets" v-bind="props" />
    <UDatePicker :calendar="{ monthSelect: true, yearSelect: true, weekNumbers: true }" default-month="1990-06" min="1920-01-01" max="2026-12-31" v-bind="props" />
    <UDatePicker highlight v-bind="props" />
    <UDatePicker disabled v-bind="props" />
    <UDatePicker icon="i-lucide-plane" v-bind="props" />
    <UDatePicker loading v-bind="props" />
  </Matrix>
</template>
