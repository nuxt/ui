<script setup lang="ts">
import theme from '#build/ui/meter'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size]
})

const value = ref(68)
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
    <USlider v-model="value" :min="0" :max="100" class="w-32" aria-label="Value" />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs" container-class="gap-4 w-48">
    <UMeter :value="value" aria-label="Storage" v-bind="props" />
    <UMeter :value="value" label="Storage used" status v-bind="props" />
    <UMeter
      :value="value * 2.5"
      :max="250"
      label="Storage"
      status
      :format="{ style: 'unit', unit: 'gigabyte' }"
      v-bind="props"
    />
  </Matrix>
</template>
