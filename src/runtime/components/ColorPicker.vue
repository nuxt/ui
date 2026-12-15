<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import type { ColorPickerOptions, ColorPickerValueChangeDetails, ColorPickerValueCommitDetails } from '@ui-sdk/vue/color-picker'
import theme from '../theme/color-picker'
import type { ComponentConfig } from '../types/tv'

type ColorPicker = ComponentConfig<typeof theme, AppConfig, 'colorPicker'>

export type { ColorPickerValueChangeDetails, ColorPickerValueCommitDetails, ColorPickerValueChangeReason, ColorPickerChangeOptions, ColorPickerSpace, ColorChannel, ColorPickerState, ColorPickerSliderState, ColorPickerSwatchItemState } from '@ui-sdk/vue/color-picker'

export interface ColorPickerProps extends Omit<ColorPickerOptions, 'value' | 'defaultValue' | 'onValueChange' | 'onValueCommit'> {
  /** The value at first, when uncontrolled, as a CSS color. A form reset returns to it. Black when not set. */
  defaultValue?: string
  /** The value, as a CSS color like `#0ea5e9` or `oklch(0.62 0.19 259)`. Can be bound with `v-model`. */
  modelValue?: string
  /** Show a slider for the alpha channel next to the hue slider. */
  alpha?: boolean
  /**
   * @defaultValue 'md'
   */
  size?: ColorPicker['variants']['size']
  class?: any
  ui?: ColorPicker['slots']
}

export interface ColorPickerEmits {
  'update:modelValue': [value: string]
  'valueChange': [value: string, details: ColorPickerValueChangeDetails]
  'valueCommit': [value: string, details: ColorPickerValueCommitDetails]
  'change': [event: Event]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { ColorPicker as ColorPickerRoot, ColorPickerArea, ColorPickerAreaCanvas, ColorPickerAreaThumb, ColorPickerSlider, ColorPickerSliderThumb, createColorPickerController } from '@ui-sdk/vue/color-picker'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { tv } from '../utils/tv'
import { useColorPickerParts } from '../parts/color-picker'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ColorPickerProps>()
const emits = defineEmits<ColorPickerEmits>()

const props = useComponentProps<ColorPickerProps>('colorPicker', _props, theme)

const overrides = useComponentOverrides((ui: ColorPicker['AppConfig']['ui']) => ui.colorPicker)

const rootProps = useForwardProps(props, ['defaultValue', 'space', 'format', 'gamut', 'readOnly', 'required', 'form', 'debug'])

const { emitFormChange, emitFormInput, size: formFieldSize, name, disabled: formFieldDisabled } = useFormField<ColorPickerProps>(_props)

// The caller's controller or our own, exposed to set the color from a template ref
const controller = props.controller ?? createColorPickerController()

// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  space: props.space,
  size: size.value
}))

// The parts take the classes of their theme slot from here
useColorPickerParts(ui, () => props.ui)

const { t } = useLocale()

// UI SDK names the thumbs in English, by the channels they move: the area's two, and the slider's hue, or blue in `srgb`
const labels = computed(() => {
  const space = props.space ?? 'hsv'
  return {
    area: t({ hsv: 'colorPicker.saturationBrightness', hsl: 'colorPicker.saturationLightness', srgb: 'colorPicker.redGreen', oklch: 'colorPicker.chromaLightness' }[space]),
    slider: t(space === 'srgb' ? 'colorPicker.blue' : 'colorPicker.hue'),
    alpha: t('colorPicker.alpha')
  }
})

// No gradient draws the area of these spaces, so a canvas paints it
const canvas = computed(() => props.space === 'oklch' || props.space === 'srgb')

function onValueChange(value: string, details: ColorPickerValueChangeDetails) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value)
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormInput()
  }
}

function onValueCommit(value: string, details: ColorPickerValueCommitDetails) {
  emits('valueCommit', value, details)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  emitFormChange()
}

defineExpose({
  /** The controller of the picker: `getValue()`, `setValue(value)` and `focus()`. */
  controller
})
</script>

<template>
  <ColorPickerRoot
    v-bind="{ ...rootProps, ...$attrs }"
    :value="props.modelValue"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @value-commit="onValueCommit"
  >
    <ColorPickerArea>
      <ColorPickerAreaCanvas v-if="canvas" />
      <ColorPickerAreaThumb :aria-label="labels.area" />
    </ColorPickerArea>

    <ColorPickerSlider orientation="vertical">
      <ColorPickerSliderThumb :aria-label="labels.slider" />
    </ColorPickerSlider>

    <ColorPickerSlider v-if="props.alpha" channel="alpha" orientation="vertical">
      <ColorPickerSliderThumb :aria-label="labels.alpha" />
    </ColorPickerSlider>
  </ColorPickerRoot>
</template>
