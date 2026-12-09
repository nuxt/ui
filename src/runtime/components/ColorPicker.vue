<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import type { ColorPickerOptions, ColorPickerValueChangeDetails, ColorPickerValueCommitDetails } from '@ui-sdk/vue/color-picker'
import theme from '../theme/color-picker'
import type { ComponentConfig } from '../types/tv'

type ColorPicker = ComponentConfig<typeof theme, AppConfig, 'colorPicker'>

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
import { tv } from '../utils/tv'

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
  size: size.value
}))

// No gradient draws the area of these spaces, so a canvas paints it
const canvas = computed(() => props.space === 'oklch' || props.space === 'srgb')

function onValueChange(value: string, details: ColorPickerValueChangeDetails) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value)
  emitFormInput()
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
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @value-change="onValueChange"
    @value-commit="onValueCommit"
  >
    <ColorPickerArea :class="ui.area({ class: props.ui?.area })">
      <ColorPickerAreaCanvas v-if="canvas" :class="ui.areaCanvas({ class: props.ui?.areaCanvas })" />
      <ColorPickerAreaThumb :class="ui.areaThumb({ class: props.ui?.areaThumb })" />
    </ColorPickerArea>

    <ColorPickerSlider orientation="vertical" :class="ui.slider({ class: props.ui?.slider })">
      <ColorPickerSliderThumb :class="ui.sliderThumb({ class: props.ui?.sliderThumb })" />
    </ColorPickerSlider>

    <ColorPickerSlider v-if="props.alpha" channel="alpha" orientation="vertical" :class="ui.slider({ class: props.ui?.slider })">
      <ColorPickerSliderThumb :class="ui.sliderThumb({ class: props.ui?.sliderThumb })" />
    </ColorPickerSlider>
  </ColorPickerRoot>
</template>
