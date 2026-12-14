<script setup lang="ts">
import theme from '#build/ui/color-picker'

const sizes = Object.keys(theme.variants.size)

const attrs = reactive({
  size: [theme.defaultVariants.size]
})

const colorHex = ref('#9c27b0')
const colorOklch = ref('oklch(0.62 0.19 259)')

function handleColorChange(event: Event) {
  colorHex.value = (event.target as HTMLInputElement).value
}
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.size" :items="sizes" multiple />

    <UButtonGroup>
      <UButton color="neutral" variant="outline" square>
        <span :style="{ backgroundColor: colorHex }" class="inline-flex size-(--ui-control-icon-size) rounded-sm" />
      </UButton>
      <UInput :model-value="colorHex" @change="handleColorChange" />
    </UButtonGroup>
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs" container-class="gap-8">
    <UColorPicker v-model="colorHex" aria-label="Color" v-bind="props" />
    <UColorPicker v-model="colorHex" alpha aria-label="Color with alpha" v-bind="props" />
    <UColorPicker v-model="colorOklch" space="oklch" aria-label="OKLCH color" v-bind="props" />
    <UColorPicker default-value="#0ea5e9" read-only aria-label="Read-only color" v-bind="props" />
    <UColorPicker default-value="#0ea5e9" disabled aria-label="Disabled color" v-bind="props" />
  </Matrix>
</template>
