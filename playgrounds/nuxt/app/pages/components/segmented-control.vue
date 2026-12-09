<script setup lang="ts">
import theme from '#build/ui/segmented-control'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)
const orientations = Object.keys(theme.variants.orientation)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size]
})

const orientation = ref('horizontal' as keyof typeof theme.variants.orientation)

const value = ref('week')

const items = ['Day', 'Week', 'Month'].map(label => ({ label, value: label.toLowerCase() }))
const itemsWithIcon = [
  { value: 'list', label: 'List', icon: 'i-lucide-list' },
  { value: 'grid', label: 'Grid', icon: 'i-lucide-layout-grid' },
  { value: 'board', label: 'Board', icon: 'i-lucide-kanban' }
]
const itemsIconOnly = itemsWithIcon.map(({ value, label, icon }) => ({ 'value': value, 'icon': icon, 'aria-label': label }))
const itemsWithDisabled = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'lifetime', label: 'Lifetime', disabled: true }
]
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
    <USelect v-model="orientation" :items="orientations" />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs" container-class="gap-8">
    <USegmentedControl v-model="value" :items="items" :orientation="orientation" aria-label="Range" v-bind="props" />
    <USegmentedControl :items="['Light', 'Dark', 'System']" default-value="System" :orientation="orientation" aria-label="Theme" v-bind="props" />
    <USegmentedControl :items="itemsWithIcon" default-value="grid" :orientation="orientation" aria-label="View" v-bind="props" />
    <USegmentedControl
      :items="itemsIconOnly"
      default-value="grid"
      square
      :orientation="orientation"
      aria-label="View"
      v-bind="props"
    />
    <USegmentedControl :items="itemsWithDisabled" default-value="monthly" :orientation="orientation" aria-label="Billing" v-bind="props" />
    <USegmentedControl
      :items="items"
      default-value="day"
      :indicator="{ followHover: true }"
      :orientation="orientation"
      aria-label="Range"
      v-bind="props"
    />
    <USegmentedControl
      :items="items"
      default-value="day"
      disabled
      :orientation="orientation"
      aria-label="Range"
      v-bind="props"
    />
  </Matrix>
</template>
