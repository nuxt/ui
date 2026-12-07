<script setup lang="ts">
/**
 * A section of per-mode shade sliders that reset as one group, the sliders
 * carry their own dirty state, so no call site has to fold it by hand. With
 * `percent` they slide from 0 to 100% instead, the opacities of the fills and borders.
 */
export interface ShadeSlider {
  model: { value: number }
  dirty: { value: boolean }
  reset: () => void
  /** The color a lifted row paints while unset, it reads `auto` instead of a shade. */
  auto?: { value: string | undefined }
}

const props = withDefaults(defineProps<{
  label?: string
  sliders?: Record<'light' | 'dark', ShadeSlider>
  /** Palette the stops resolve against. */
  chip?: string
  /** Percent sliders in place of the shade ladder. */
  percent?: boolean
  /** The color each percent row paints on the page of its mode, for its chip. */
  swatches?: Partial<Record<'light' | 'dark', string>>
}>(), {
  // an empty record rather than undefined: a `?? {}` in the v-for widens the
  // item to never, and a Partial makes every row possibly-undefined
  sliders: () => ({}) as Record<'light' | 'dark', ShadeSlider>
})

const appConfig = useAppConfig()

const rows = computed(() => Object.values(props.sliders))

const dirty = computed(() => rows.value.some(slider => slider.dirty.value))

function reset() {
  rows.value.forEach(slider => slider.reset())
}
</script>

<template>
  <ThemeStudioSection
    :label="label"
    :resettable="!!rows.length"
    :reset-dirty="dirty"
    @reset="reset"
  >
    <ThemeStudioRow
      v-for="(slider, mode) in sliders"
      :key="mode"
      v-model="slider.model.value"
      :control="percent ? 'slider' : 'shade'"
      :mode="mode"
      :chip="chip"
      :swatch="swatches?.[mode] ?? slider.auto?.value"
      :auto="!!slider.auto?.value"
      :label="percent ? `${label} ${mode}` : undefined"
      :icon="percent && !swatches?.[mode] ? (mode === 'light' ? appConfig.ui.icons.light : appConfig.ui.icons.dark) : undefined"
      :max="percent ? 100 : undefined"
      :unit="percent ? '%' : undefined"
    />
  </ThemeStudioSection>
</template>
