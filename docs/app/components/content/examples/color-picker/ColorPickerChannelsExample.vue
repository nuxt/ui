<script setup lang="ts">
import { ColorPicker, ColorPickerArea, ColorPickerAreaCanvas, ColorPickerAreaThumb, ColorPickerSlider, ColorPickerSliderThumb, ColorPickerSwatches, ColorPickerSwatchItem } from '@nuxt/ui/color-picker'

const presets = ['hsl(0 80% 55%)', 'hsl(140 60% 45%)', 'hsl(220 70% 55%)']
</script>

<template>
  <ColorPicker space="hsl" default-value="hsl(220 70% 55%)" aria-label="Background" class="flex-col w-64">
    <div class="flex gap-3">
      <ColorPickerArea x="hue" y="lightness" class="size-auto grow aspect-square">
        <ColorPickerAreaCanvas />
        <ColorPickerAreaThumb />
      </ColorPickerArea>

      <ColorPickerSlider channel="saturation" orientation="vertical">
        <ColorPickerSliderThumb />
      </ColorPickerSlider>
    </div>

    <ColorPickerSwatches aria-label="Presets">
      <ColorPickerSwatchItem v-for="preset in presets" :key="preset" v-slot="{ state }" :value="preset">
        <UIcon v-if="state.selected" name="i-lucide-check" class="size-4 text-white" />
      </ColorPickerSwatchItem>
    </ColorPickerSwatches>
  </ColorPicker>
</template>
