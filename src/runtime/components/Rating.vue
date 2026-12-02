<script lang="ts">
import type { VNode } from 'vue'
import type { RatingRootProps, RatingRootEmits } from 'reka-ui'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/rating'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'

type Rating = ComponentConfig<typeof theme, AppConfig, 'rating'>

export interface RatingProps extends Pick<RatingRootProps, 'length' | 'step' | 'name' | 'disabled' | 'required' | 'clearable' | 'hoverable' | 'modelValue' | 'defaultValue'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /** The id of the rating. */
  id?: string
  /**
   * Make the rating readonly (non-interactive).
   * @defaultValue false
   */
  readonly?: boolean
  /**
   * The icon displayed for each rating value.
   * @defaultValue appConfig.ui.icons.star
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * The icon displayed for empty rating values. Defaults to `icon` when not provided.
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

export interface RatingEmits extends RatingRootEmits {
  change: [event: Event]
}

export interface RatingSlots {
  /** Rendered for each item. `filled` is `false` for the empty background layer and `true` for the highlighted overlay. */
  item?(props: { index: number, filled: boolean }): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { RatingRoot, RatingItem, RatingItemIndicator } from 'reka-ui'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { tv } from '../utils/tv'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<RatingProps>(), {
  length: 5,
  step: 1,
  readonly: false,
  defaultValue: 0,
  orientation: 'horizontal',
  hoverable: false,
  clearable: false
})
const emits = defineEmits<RatingEmits>()
defineSlots<RatingSlots>()

const props = useComponentProps<RatingProps>('rating', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Rating['AppConfig']
const overrides = useComponentOverrides((ui: Rating['AppConfig']['ui']) => ui.rating)

const rootProps = useForwardProps(props, ['as', 'length', 'step', 'hoverable', 'clearable', 'required', 'modelValue', 'defaultValue'], emits)

const { id, emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, name, disabled: formFieldDisabled, ariaAttrs } = useFormField<RatingProps>(_props)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)
// `readonly` blocks interaction too, but only an explicit `disabled` dims the control.
const rootDisabled = computed(() => disabled.value || props.readonly)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: size.value,
  color: color.value,
  orientation: props.orientation,
  readonly: props.readonly && !disabled.value,
  disabled: disabled.value
}))

const starIcon = computed(() => props.icon ?? appConfig.ui.icons.star)

function onUpdate(value: number) {
  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  const event = new Event('change', { target: { value } })
  emits('change', event)
  emitFormChange()
  emitFormInput()
}
</script>

<template>
  <RatingRoot
    :id="id"
    v-slot="{ items }"
    data-slot="rating"
    v-bind="{ ...rootProps, ...$attrs, ...ariaAttrs }"
    :name="name"
    :disabled="rootDisabled"
    :aria-readonly="props.readonly || undefined"
    :orientation="props.orientation"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @update:model-value="onUpdate"
  >
    <RatingItem
      v-for="item in items"
      v-slot="{ steps }"
      :key="item"
      :item="item"
      data-slot="rating-item"
      :class="ui.item({ class: props.ui?.item })"
    >
      <!-- Empty icon as background -->
      <slot name="item" :index="item" :filled="false">
        <UIcon
          :name="props.emptyIcon ?? starIcon"
          data-slot="rating-empty-icon"
          :class="ui.emptyIcon({ class: props.ui?.emptyIcon })"
        />
      </slot>

      <!-- Indicators overlaid for each step, clipped to the rated fraction -->
      <RatingItemIndicator
        v-for="step in steps"
        :key="step"
        :step="step"
        :aria-label="t('rating.rate', { value: step, length: props.length! })"
        data-slot="rating-indicator"
        :class="ui.indicator({ class: props.ui?.indicator })"
      >
        <slot name="item" :index="item" :filled="true">
          <UIcon
            :name="starIcon"
            data-slot="rating-icon"
            :class="ui.icon({ class: props.ui?.icon })"
          />
        </slot>
      </RatingItemIndicator>
    </RatingItem>
  </RatingRoot>
</template>
