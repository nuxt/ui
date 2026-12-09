<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ProgressOptions, ProgressState, ProgressValueState } from '@ui-sdk/vue/progress'
import theme from '../theme/progress'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Progress = ComponentConfig<typeof theme, AppConfig, 'progress'>

export interface ProgressProps extends Omit<ProgressOptions, 'max'> {
  /**
   * The element the root should render as.
   * @defaultValue 'div'
   */
  as?: PartTag
  /**
   * The highest value. An array is a list of steps: the value is the index of the current one, and each is shown under the bar.
   * @defaultValue 100
   */
  max?: number | Array<any>
  /** The visible name of the progress bar. Without it, name the bar with `aria-label`. */
  label?: string
  /** Display the formatted value. */
  status?: boolean
  /** Whether the progress is visually inverted. */
  inverted?: boolean
  /**
   * @defaultValue 'md'
   */
  size?: Progress['variants']['size']
  /**
   * Any theme color, or any CSS color value for palettes outside the theme.
   * @defaultValue 'primary'
   */
  color?: Progress['variants']['color'] | (string & {})
  /**
   * The orientation of the progress bar.
   * @defaultValue 'horizontal'
   */
  orientation?: Progress['variants']['orientation']
  /**
   * The animation of the progress bar.
   * @defaultValue 'carousel'
   */
  animation?: Progress['variants']['animation']
  class?: any
  ui?: Progress['slots']
}

export type ProgressSlots = {
  label?(props: ProgressState): VNode[]
  value?(props: ProgressValueState): VNode[]
} & {
  [key: `step-${number}`]: (props: { step: any }) => VNode[]
}

</script>

<script setup lang="ts">
import { computed } from 'vue'
import { progress } from '@ui-sdk/core/progress'
import { Progress as Root, ProgressLabel, ProgressValue, ProgressTrack, ProgressIndicator } from '@ui-sdk/vue/progress'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePartsAs } from '../utils/parts'
import { tv } from '../utils/tv'

const _props = withDefaults(defineProps<ProgressProps>(), {
  orientation: 'horizontal'
})
const slots = defineSlots<ProgressSlots>()

const props = useComponentProps('progress', _props, theme)

const { code } = useLocale()
const overrides = useComponentOverrides((ui: Progress['AppConfig']['ui']) => ui.progress)

const rootProps = useForwardProps(props, ['value', 'min', 'format', 'getValueLabel', 'debug'])

// The parts whose element `as` can change, ready-made for their own element
const { root: ProgressRoot } = usePartsAs(progress, () => props.as, { root: ['div', Root] })

// A list of steps is a range from its first index to its last
const steps = computed(() => Array.isArray(props.max) ? props.max : undefined)
// eslint-disable-next-line vue/no-dupe-keys
const max = computed(() => steps.value ? steps.value.length - 1 : props.max as number | undefined)

const isIndeterminate = computed(() => props.value === undefined || props.value === null)

function stepVariant(index: number) {
  if (index !== Number(props.value)) {
    return 'other'
  }

  return index === 0 ? 'first' : index === max.value ? 'last' : 'active'
}

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  animation: props.animation,
  size: props.size,
  color: props.color as Progress['variants']['color'],
  orientation: props.orientation,
  inverted: props.inverted
}))

// `tv` skips a color it doesn't know, so a value outside the theme palette adds no class
// and is applied inline instead.
// The colors the theme knows, with the ones the app config and each `<UTheme>` add
const themeColors = computed(() => Object.keys(Object.assign({ ...theme.variants?.color }, ...overrides.value.levels.map(level => level?.variants?.color))))

const customColor = computed(() => props.color && !themeColors.value.includes(props.color) ? props.color : undefined)
</script>

<template>
  <ProgressRoot
    v-bind="rootProps"
    :max="max"
    :locale="props.locale ?? code"
    :data-orientation="props.orientation"
    data-slot="progress"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
  >
    <ProgressLabel v-if="props.label || !!slots.label" v-slot="{ state }: { state: ProgressState }" data-slot="progress-label" :class="ui.label({ class: props.ui?.label })">
      <slot name="label" v-bind="state">
        {{ props.label }}
      </slot>
    </ProgressLabel>

    <ProgressValue v-if="!isIndeterminate && (props.status || !!slots.value)" v-slot="{ state }: { state: ProgressValueState }" data-slot="progress-value" :class="ui.value({ class: props.ui?.value })">
      <slot name="value" v-bind="state">
        {{ state.text }}
      </slot>
    </ProgressValue>

    <ProgressTrack data-slot="progress-track" :class="ui.track({ class: props.ui?.track })" style="transform: translateZ(0)">
      <ProgressIndicator data-slot="progress-indicator" :class="ui.indicator({ class: props.ui?.indicator })" :style="customColor ? { backgroundColor: customColor } : undefined" />
    </ProgressTrack>

    <div v-if="steps" data-slot="progress-steps" :class="ui.steps({ class: props.ui?.steps })" :style="customColor ? { color: customColor } : undefined">
      <div v-for="(step, index) in steps" :key="index" data-slot="progress-step" :class="ui.step({ class: props.ui?.step, step: stepVariant(index) })">
        <slot :name="(`step-${index}` as const)" :step="step">
          {{ step }}
        </slot>
      </div>
    </div>
  </ProgressRoot>
</template>
