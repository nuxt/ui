<script setup lang="ts">
import { ColorPicker, ColorPickerArea, ColorPickerAreaThumb, ColorPickerSlider, ColorPickerSliderThumb, ColorPickerSwatch, ColorPickerInput, ColorPickerSwatches, ColorPickerSwatchItem } from '@nuxt/ui/color-picker'

const presets = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#0ea5e9', '#6366f1', '#a855f7', '#ec4899']
</script>

<template>
  <ColorPicker default-value="#0ea5e9" aria-label="Brand color" class="flex-col w-56">
    <ColorPickerArea class="size-auto w-full aspect-square">
      <ColorPickerAreaThumb />
    </ColorPickerArea>

    <ColorPickerSlider channel="hue">
      <ColorPickerSliderThumb />
    </ColorPickerSlider>

    <ColorPickerSlider channel="alpha">
      <ColorPickerSliderThumb />
    </ColorPickerSlider>

    <div class="flex items-center gap-2">
      <ColorPickerSwatch />
      <ColorPickerInput aria-label="Color" class="min-w-0 grow rounded-md px-2.5 py-1.5 text-sm bg-default ring ring-inset ring-strong focus-visible:ring-2 focus-visible:ring-accent-focus outline-none" />
    </div>

    <ColorPickerSwatches aria-label="Presets">
      <ColorPickerSwatchItem v-for="preset in presets" :key="preset" :value="preset" />
    </ColorPickerSwatches>
  </ColorPicker>
</template>
