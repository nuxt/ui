<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { SliderOptions, SliderThumbState, SliderValueChangeDetails, SliderValueCommitDetails } from '@ui-sdk/vue/slider'
import theme from '../theme/slider'
import type { ComponentConfig } from '../types/tv'

type Slider = ComponentConfig<typeof theme, AppConfig, 'slider'>

export type { SliderValueChangeDetails, SliderValueCommitDetails, SliderValueChangeReason, SliderChangeOptions, SliderState, SliderThumbState, SliderValueState } from '@ui-sdk/vue/slider'

type SliderValue = number | number[]

export interface SliderProps<T extends SliderValue = SliderValue> extends Omit<SliderOptions, 'value' | 'defaultValue' | 'onValueChange' | 'onValueCommit' | 'orientation'> {
  /**
   * @defaultValue 'md'
   */
  size?: Slider['variants']['size']
  /**
   * @defaultValue 'primary'
   */
  color?: Slider['variants']['color']
  /**
   * The orientation of the slider. Vertical sliders grow upward.
   * @defaultValue 'horizontal'
   */
  orientation?: Slider['variants']['orientation']
  /** The value at first, when uncontrolled: a number for one thumb, or an array with one number per thumb. A form reset returns to it. */
  defaultValue?: T
  /** The value: a number for one thumb, or an array with one number per thumb. Can be bound with `v-model`. */
  modelValue?: T
  class?: any
  ui?: Slider['slots']
}

export interface SliderEmits<T extends SliderValue = SliderValue> {
  'update:modelValue': [value: T]
  'valueChange': [value: T, details: SliderValueChangeDetails]
  'valueCommit': [value: T, details: SliderValueCommitDetails]
  'change': [event: Event]
}

export interface SliderSlots {
  thumb?(props: SliderThumbState): VNode[]
}
</script>

<script setup lang="ts" generic="T extends SliderValue = SliderValue">
import { computed, useAttrs } from 'vue'
import { Slider as SliderRoot, SliderControl, SliderTrack, SliderIndicator, SliderThumb, createSliderController } from '@ui-sdk/vue/slider'
import { useFieldControl } from '@ui-sdk/vue/field'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { omit, pick } from '../utils'
import { tv } from '../utils/tv'
import { useSliderParts } from '../parts/slider'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SliderProps<T>>(), {
  orientation: 'horizontal'
})
const emits = defineEmits<SliderEmits<T>>()
const slots = defineSlots<SliderSlots>()

const props = useComponentProps<SliderProps<T>>('slider', _props, theme)

const { t, code } = useLocale()
const overrides = useComponentOverrides((ui: Slider['AppConfig']['ui']) => ui.slider)

const rootProps = useForwardProps(props, ['min', 'max', 'step', 'largeStep', 'minStepsBetweenThumbs', 'orientation', 'thumbAlignment', 'readOnly', 'required', 'form', 'format', 'debug'])

const { emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, name, disabled: formFieldDisabled } = useFormField<SliderProps<T>>(_props)

// Inside a UField, its label names a single thumb
const inField = !!useFieldControl()

// The caller's controller or our own, exposed to move the slider from a template ref
const ownController = createSliderController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  disabled: disabled.value,
  size: size.value,
  color: color.value,
  orientation: props.orientation
}))

// The parts take the classes of their theme slot from here
useSliderParts(ui, () => props.ui)

// The state of a part reads its fields lazily, so `v-bind` would spread nothing: the slot gets them copied
function thumbState(state: SliderThumbState): SliderThumbState {
  const { index, thumbValue, percent, dragging, disabled, readOnly, required, orientation } = state
  return { index, thumbValue, percent, dragging, disabled, readOnly, required, orientation }
}

// The name of a single thumb goes to its input. A range is a group named by these,
// and each thumb gets a name of its own so they can be told apart.
const thumbAttrs = ['aria-label', 'aria-labelledby', 'aria-describedby']

const attrs = useAttrs()

function count(value: SliderValue | undefined) {
  return Array.isArray(value) ? value.length : 1
}

// Read from the value's shape, as UI SDK does to name a range by the field around it
const range = computed(() => count(props.modelValue ?? props.defaultValue) > 1)

function thumbLabel(index: number, total: number) {
  if (total === 1) {
    return (attrs['aria-label'] as string | undefined) ?? (attrs['aria-labelledby'] || inField ? undefined : t('slider.thumb'))
  }
  if (total === 2) {
    return index === 0 ? t('slider.min') : t('slider.max')
  }

  return t('slider.value', { index: index + 1, total })
}

function onValueChange(value: SliderValue, details: SliderValueChangeDetails) {
  emits('valueChange', value as T, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value as T)
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormInput()
  }
}

function onValueCommit(value: SliderValue, details: SliderValueCommitDetails) {
  emits('valueCommit', value as T, details)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  emitFormChange()
}

defineExpose({
  /** The controller of the slider: `getValue()`, `setValue(value)` and `focus(thumb?)`. */
  controller
})
</script>

<template>
  <SliderRoot
    v-slot="{ state }"
    v-bind="{ ...rootProps, ...(range ? $attrs : omit($attrs, thumbAttrs)) }"
    :value="props.modelValue"
    :default-value="props.defaultValue"
    :locale="props.locale ?? code"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @value-commit="onValueCommit"
  >
    <SliderControl>
      <SliderTrack>
        <SliderIndicator />

        <SliderThumb
          v-for="index in count(state.value)"
          :key="index"
          :index="index - 1"
          v-bind="count(state.value) === 1 ? pick($attrs, thumbAttrs) : {}"
          :aria-label="thumbLabel(index - 1, count(state.value))"
        >
          <template v-if="!!slots.thumb" #default="{ state: thumb }">
            <slot name="thumb" v-bind="thumbState(thumb)" />
          </template>
        </SliderThumb>
      </SliderTrack>
    </SliderControl>
  </SliderRoot>
</template>
