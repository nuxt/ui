<script setup lang="ts">
import { ColorPicker, ColorPickerArea, ColorPickerAreaThumb, ColorPickerEyeDropper, ColorPickerSlider, ColorPickerSliderThumb, ColorPickerSwatch, ColorPickerInput, ColorPickerSwatches, ColorPickerSwatchItem, formatColor, parseColor } from '@nuxt/ui/color-picker'
import type { ColorFormat } from '@nuxt/ui/color-picker'

const formats: { label: string, value: ColorFormat }[] = [
  { label: 'Hex', value: 'hex' },
  { label: 'RGB', value: 'srgb' },
  { label: 'HSL', value: 'hsl' },
  { label: 'OKLCH', value: 'oklch' }
]

const presets = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#0ea5e9', '#6366f1', '#a855f7', '#ec4899']

const format = ref<ColorFormat>('hex')
const value = ref('#0ea5e9')

function changeFormat(next: ColorFormat | null) {
  if (!next) {
    return
  }

  format.value = next
  value.value = formatColor(parseColor(value.value)!, next)
}
</script>

<template>
  <ColorPicker v-model:value="value" aria-label="Brand color" :format="format" class="flex-col w-64">
    <ColorPickerArea class="size-auto w-full aspect-square">
      <ColorPickerAreaThumb />
    </ColorPickerArea>

    <div class="flex items-center gap-2">
      <ColorPickerEyeDropper icon="i-lucide-pipette" aria-label="Pick from screen" />

      <div class="flex grow flex-col gap-3">
        <ColorPickerSlider channel="hue">
          <ColorPickerSliderThumb />
        </ColorPickerSlider>

        <ColorPickerSlider channel="alpha">
          <ColorPickerSliderThumb />
        </ColorPickerSlider>
      </div>

      <ColorPickerSwatch />
    </div>

    <div class="flex items-center gap-2">
      <USelect :model-value="format" :items="formats" aria-label="Format" class="w-28" @update:model-value="changeFormat" />
      <ColorPickerInput aria-label="Color" class="grow" />
    </div>

    <ColorPickerSwatches aria-label="Presets">
      <ColorPickerSwatchItem v-for="preset in presets" :key="preset" :value="preset" />
    </ColorPickerSwatches>
  </ColorPicker>
</template>
