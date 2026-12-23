<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { RatingOptions, RatingItemState, RatingValueChangeReason } from '@ui-sdk/vue/rating'
import theme from '../theme/rating'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'

type Rating = ComponentConfig<typeof theme, AppConfig, 'rating'>

export type { RatingValueChangeReason, RatingChangeOptions, RatingState, RatingItemState } from '@ui-sdk/vue/rating'

export interface RatingProps extends Omit<RatingOptions, 'value' | 'onValueChange'> {
  /** The id of the rating. */
  id?: string
  /** The score, or `null` before anyone rates. Can be bound with `v-model`. */
  modelValue?: number | null
  /**
   * The icon displayed for each star.
   * @defaultValue appConfig.ui.icons.star
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * The icon displayed under the part of a star the score doesn't cover. Defaults to `icon` when not provided.
   * @IconifyIcon
   */
  emptyIcon?: IconProps['name']
  /**
   * @defaultValue 'primary'
   */
  color?: Rating['variants']['color']
  /**
   * @defaultValue 'md'
   */
  size?: Rating['variants']['size']
  /**
   * The orientation of the rating.
   * @defaultValue 'horizontal'
   */
  orientation?: Rating['variants']['orientation']
  class?: any
  ui?: Rating['slots']
}

export interface RatingEmits {
  'update:modelValue': [value: number | null]
  'valueChange': [value: number | null, details: ChangeDetails<RatingValueChangeReason>]
  'change': [event: Event]
}

export interface RatingSlots {
  /**
   * Rendered for each star, with its state. `filled` is `false` for the empty layer and `true` for the layer clipped to the score,
   * and `fill` how much of the star the score covers, from 0 to 1.
   */
  item?(props: { filled: boolean } & RatingItemState): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Rating as RatingRoot, RatingItem, createRatingController } from '@ui-sdk/vue/rating'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { useRatingParts } from '../parts/rating'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<RatingProps>(), {
  orientation: 'horizontal'
})
const emits = defineEmits<RatingEmits>()
defineSlots<RatingSlots>()

const props = useComponentProps<RatingProps>('rating', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Rating['AppConfig']
const overrides = useComponentOverrides((ui: Rating['AppConfig']['ui']) => ui.rating)

const rootProps = useForwardProps(props, ['defaultValue', 'max', 'step', 'deselectable', 'previewOnHover', 'readOnly', 'required', 'form', 'loop', 'debug'])

const { emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, name, disabled: formFieldDisabled } = useFormField<RatingProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => null)

// The caller's controller or our own, exposed to set the score from a template ref
const ownController = createRatingController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: size.value,
  color: color.value,
  orientation: props.orientation,
  disabled: disabled.value
}))

// The parts take the classes of their theme slot from here
useRatingParts(ui, () => props.ui)

const starIcon = computed(() => props.icon ?? appConfig.ui.icons.star)

// The state of a part reads its fields lazily, so `v-bind` would spread nothing: the slot gets them copied
function itemState(state: RatingItemState): RatingItemState {
  const { index, fill, checked, highlighted, disabled, readOnly } = state
  return { index, fill, checked, highlighted, disabled, readOnly }
}

// A read-only Rating is one image of the score, so it reads "Rated", not "Rate"
function getValueLabel(value: number, max: number) {
  return props.getValueLabel?.(value, max) ?? t(props.readOnly ? 'rating.rated' : 'rating.rate', { value, length: max })
}

function onValueChange(value: number | null, details: ChangeDetails<RatingValueChangeReason>) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormChange()
    emitFormInput()
  }
}

defineExpose({
  /** The controller of the rating: `getValue()`, `setValue(value)` and `focus()`. */
  controller
})
</script>

<template>
  <RatingRoot
    :id="props.id"
    v-bind="{ ...rootProps, ...$attrs }"
    :value="model"
    :name="name"
    :disabled="disabled"
    :get-value-label="getValueLabel"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
  >
    <RatingItem v-slot="{ state }">
      <slot name="item" v-bind="itemState(state)" :filled="false">
        <UIcon :name="props.emptyIcon ?? starIcon" data-slot="rating-empty-icon" :class="ui.emptyIcon({ class: props.ui?.emptyIcon })" />
      </slot>

      <span data-slot="rating-indicator" :class="ui.indicator({ class: props.ui?.indicator })">
        <slot name="item" v-bind="itemState(state)" :filled="true">
          <UIcon :name="starIcon" data-slot="rating-icon" :class="ui.icon({ class: props.ui?.icon })" />
        </slot>
      </span>
    </RatingItem>
  </RatingRoot>
</template>
