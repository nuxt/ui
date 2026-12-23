<script setup lang="ts">
import theme from '#build/ui/calendar'

const singleValue = ref<string | null>('2022-01-10')
const multipleValue = ref<string[]>(['2022-01-10', '2022-01-20'])
const rangeValue = ref<[string, string] | null>(['2022-01-10', '2022-01-20'])

const colors = Object.keys(theme.variants.color)
const variants = Object.keys(theme.variants.variant)
const sizes = Object.keys(theme.variants.size)
const modes = ['single', 'multiple', 'range']

const attrs = reactive({
  color: [theme.defaultVariants.color],
  variant: [theme.defaultVariants.variant],
  size: [theme.defaultVariants.size],
  mode: ['single'] as ('single' | 'multiple' | 'range')[]
})

const weekNumbers = ref(false)
const selects = ref(false)
const twoMonths = ref(false)
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
    <USelect v-model="attrs.mode" :items="modes" multiple />
    <USwitch v-model="weekNumbers" label="Week numbers" />
    <USwitch v-model="selects" label="Selects" />
    <USwitch v-model="twoMonths" label="Two months" />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UCalendar
      v-if="props?.mode === 'range'"
      v-model="rangeValue"
      v-bind="props"
      mode="range"
      :week-numbers="weekNumbers"
      :month-select="selects"
      :year-select="selects"
      :months="twoMonths ? 2 : 1"
    />
    <UCalendar
      v-else-if="props?.mode === 'multiple'"
      v-model="multipleValue"
      v-bind="props"
      mode="multiple"
      :week-numbers="weekNumbers"
      :month-select="selects"
      :year-select="selects"
      :months="twoMonths ? 2 : 1"
    />
    <UCalendar
      v-else
      v-model="singleValue"
      :week-numbers="weekNumbers"
      :month-select="selects"
      :year-select="selects"
      :months="twoMonths ? 2 : 1"
      v-bind="props"
    />
  </Matrix>
</template>
