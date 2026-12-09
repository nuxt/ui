<script setup lang="ts">
import { Field, FieldLabel } from '@nuxt/ui/field'
import { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb, SliderValue } from '@nuxt/ui/slider'
</script>

<template>
  <Field class="w-full">
    <Slider
      :default-value="[200, 800]"
      :min="0"
      :max="1000"
      :step="10"
      :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
      thumb-alignment="edge"
    >
      <div class="flex items-center justify-between mb-2">
        <FieldLabel>Price</FieldLabel>
        <SliderValue class="text-sm text-muted tabular-nums" />
      </div>

      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb :index="0" aria-label="Minimum price" />
          <SliderThumb :index="1" aria-label="Maximum price" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  </Field>
</template>
