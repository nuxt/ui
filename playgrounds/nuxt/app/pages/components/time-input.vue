<script setup lang="ts">
import { Time } from '@internationalized/date'
import theme from '#build/ui/time-input'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)
const variants = Object.keys(theme.variants.variant)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size],
  variant: [theme.defaultVariants.variant]
})

const value = shallowRef(new Time(12, 30))
const range = shallowRef({
  start: new Time(8, 0),
  end: new Time(16, 30)
})
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UTimeInput v-model="value" autofocus v-bind="props" />
    <UTimeInput :default-value="new Time(12, 30)" v-bind="props" />
    <UTimeInput v-model="range" range v-bind="props" />
    <UTimeInput :default-value="{ start: new Time(8, 0), end: new Time(16, 30) }" range v-bind="props" />
    <UTimeInput highlight v-bind="props" />
    <UTimeInput disabled v-bind="props" />
    <UTimeInput required v-bind="props" />
    <UTimeInput :hour-cycle="24" v-bind="props" />
    <UTimeInput icon="i-lucide-clock" v-bind="props" />
    <UTimeInput icon="i-lucide-clock" trailing v-bind="props" />
    <UTimeInput :avatar="{ src: 'https://github.com/benjamincanac.png' }" icon="i-lucide-clock" trailing v-bind="props" />
    <UTimeInput loading v-bind="props" />
    <UTimeInput loading trailing v-bind="props" />
    <UTimeInput loading icon="i-lucide-clock" trailing-icon="i-lucide-chevron-down" v-bind="props" />
  </Matrix>
</template>
