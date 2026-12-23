<script setup lang="ts">
import theme from '#build/ui/switch'

const colors = Object.keys(theme.variants.color)
const variants = Object.keys(theme.variants.variant)
const sizes = Object.keys(theme.variants.size)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  variant: [theme.defaultVariants.variant],
  size: [theme.defaultVariants.size]
})

const value = ref(true)
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <USwitch v-model="value" label="Model value" v-bind="props" />
    <USwitch label="Default value" default-checked v-bind="props" />
    <USwitch label="Required" required v-bind="props" />
    <USwitch label="Disabled" disabled v-bind="props" />
    <USwitch label="Icon" default-checked checked-icon="i-lucide-check" unchecked-icon="i-lucide-x" v-bind="props" />
    <USwitch label="Read only" read-only default-checked v-bind="props" />
    <USwitch label="Description" description="This is a description" v-bind="props" />
  </Matrix>
</template>
