<script setup lang="ts">
import theme from '#build/ui/date-input'

const colors = Object.keys(theme.variants.color)
const variants = Object.keys(theme.variants.variant)
const sizes = Object.keys(theme.variants.size)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  variant: [theme.defaultVariants.variant],
  size: [theme.defaultVariants.size]
})

const value = ref<string | null>('2022-01-10')
const dateTime = ref<string | null>('2022-01-10T14:30')
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UDateInput v-model="value" autofocus v-bind="props" />
    <UDateInput default-value="2022-01-10" v-bind="props" />
    <UDateInput v-model="dateTime" granularity="minute" v-bind="props" />
    <UDateInput default-value="2022-01-10" max="2021-12-31" v-bind="props" />
    <UDateInput default-value="2022-01-10" locale="de-DE" v-bind="props" />
    <UDateInput highlight v-bind="props" />
    <UDateInput disabled v-bind="props" />
    <UDateInput required v-bind="props" />
    <UDateInput icon="i-lucide-clock" v-bind="props" />
    <UDateInput icon="i-lucide-clock" trailing v-bind="props" />
    <UDateInput :avatar="{ src: 'https://github.com/benjamincanac.png' }" icon="i-lucide-clock" trailing v-bind="props" />
    <UDateInput loading v-bind="props" />
    <UDateInput loading trailing v-bind="props" />
    <UDateInput loading icon="i-lucide-clock" trailing-icon="i-lucide-chevron-down" v-bind="props" />
  </Matrix>
</template>
