<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/progress-group'
import type { IconProps } from './Icon.vue'
import type { DynamicSlots } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type ProgressGroup = ComponentConfig<typeof theme, AppConfig, 'progressGroup'>

export interface ProgressGroupItem {
  label?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** The part of `max` this segment takes up. */
  value?: number
  /**
   * Any theme color, or any CSS color value for palettes outside the theme.
   * @defaultValue 'primary'
   */
  color?: ProgressGroup['variants']['color'] | (string & {})
  slot?: string
  class?: any
  ui?: Partial<Pick<ProgressGroup['slots'], 'segment' | 'indicator' | 'item' | 'itemLeadingIcon' | 'itemLeadingDot' | 'itemLabel' | 'itemTrailing'>>
  [key: string]: any
}

export interface ProgressGroupProps<T extends ProgressGroupItem = ProgressGroupItem> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  items?: T[]
  /**
   * The value all items add up to, used to compute each segment's share of the track.
   * @defaultValue 100
   */
  max?: number
  /** Display the summed progress value. */
  status?: boolean
  /**
   * @defaultValue 'md'
   */
  size?: ProgressGroup['variants']['size']
  /**
   * Any theme color, or any CSS color value for palettes outside the theme.
   * @defaultValue 'primary'
   */
  color?: ProgressGroup['variants']['color'] | (string & {})
  /**
   * The orientation of the progress bar.
   * @defaultValue 'horizontal'
   */
  orientation?: ProgressGroup['variants']['orientation']
  class?: any
  ui?: ProgressGroup['slots']
}

type SlotProps<T extends ProgressGroupItem> = (props: { item: T, index: number, percent: number }) => VNode[]

export type ProgressGroupSlots<T extends ProgressGroupItem = ProgressGroupItem> = {
  'status'?: (props: { percent: number }) => VNode[]
  'item'?: SlotProps<T>
  'item-leading'?: SlotProps<T>
  'item-label'?: SlotProps<T>
  'item-trailing'?: SlotProps<T>
} & DynamicSlots<T, 'leading' | 'label' | 'trailing', { index: number, percent: number }>

</script>

<script setup lang="ts" generic="T extends ProgressGroupItem">
import { computed } from 'vue'
import { ProgressRoot, ProgressIndicator } from 'reka-ui'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { tv } from '../utils/tv'
import { resolveColor } from '../utils'
import UIcon from './Icon.vue'

const _props = withDefaults(defineProps<ProgressGroupProps<T>>(), {
  max: 100,
  orientation: 'horizontal'
})
const slots = defineSlots<ProgressGroupSlots<T>>()

const props = useComponentProps<ProgressGroupProps<T>>('progressGroup', _props, theme)

const overrides = useComponentOverrides((ui: ProgressGroup['AppConfig']['ui']) => ui.progressGroup)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  color: props.color as ProgressGroup['variants']['color'],
  orientation: props.orientation
}))

// `ProgressRoot` logs an error and falls back to 100 for a `max` that isn't a positive
// number, so resolve it here to keep the segment widths and the console quiet.
// eslint-disable-next-line vue/no-dupe-keys
const max = computed(() => {
  const value = Number(props.max)

  return Number.isFinite(value) && value > 0 ? value : 100
})

// `ProgressRoot` turns a value below `0` or above `max` into `null`, which reads as
// indeterminate, so clamp before handing it over.
const values = computed(() => (props.items ?? []).map(item => Math.min(Math.max(Number(item.value) || 0, 0), max.value)))

const percents = computed(() => values.value.map(value => (value / max.value) * 100))

const percent = computed(() => Math.min(100, Math.round(percents.value.reduce((total, value) => total + value, 0))))

// The theme reads the size off `--percent` so `ui.status` can override it, an inline
// `width` would win over the class.
const statusStyle = computed(() => ({ '--percent': `${percent.value}%` }))

// A color the theme doesn't list is applied inline. `tv` gives a name its scope, which
// only has a rule for a color added with the `@nuxt/ui/colors` plugin, and adds no class
// for any other CSS color.
// The colors the theme knows, with the ones the app config and each `<UTheme>` add
const themeColors = computed(() => Object.keys(Object.assign({ ...theme.variants?.color }, ...overrides.value.levels.map(level => level?.variants?.color))))

const itemColors = computed(() => (props.items ?? []).map(item => (item.color || props.color) as ProgressGroup['variants']['color']))

const customColors = computed(() => itemColors.value.map(color => color && !themeColors.value.includes(color) ? resolveColor(color) : undefined))

const hasList = computed(() => !!props.items?.length
  && (props.items.some(item => item.label || item.icon || item.slot)
    || !!slots.item || !!slots['item-leading'] || !!slots['item-label'] || !!slots['item-trailing']))

function segmentStyle(index: number) {
  const value = `${percents.value[index] ?? 0}%`

  return props.orientation === 'vertical' ? { height: value } : { width: value }
}

// `ProgressRoot` derives `aria-label` from `getValueLabel`, whose default is the segment's
// percentage, so only override it to name a segment after its item.
const valueLabels = computed(() => (props.items ?? []).map((item) => {
  const label = item.label

  return label ? () => label : undefined
}))
</script>

<template>
  <Primitive :as="props.as" :data-orientation="props.orientation" data-slot="progress-group" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div v-if="props.status || !!slots.status" data-slot="progress-group-status" :class="ui.status({ class: props.ui?.status })" :style="statusStyle">
      <slot name="status" :percent="percent">
        {{ percent }}%
      </slot>
    </div>

    <div data-slot="progress-group-base" :class="ui.base({ class: props.ui?.base })">
      <ProgressRoot
        v-for="(item, index) in props.items"
        :key="index"
        :model-value="values[index]"
        :max="max"
        :get-value-label="valueLabels[index]"
        data-slot="progress-group-segment"
        :class="ui.segment({ class: [props.ui?.segment, item.ui?.segment] })"
        :style="segmentStyle(index)"
      >
        <ProgressIndicator data-slot="progress-group-indicator" :class="ui.indicator({ color: itemColors[index], class: [props.ui?.indicator, item.ui?.indicator] })" :style="customColors[index] ? { backgroundColor: customColors[index] } : undefined" />
      </ProgressRoot>
    </div>

    <ul v-if="hasList" data-slot="progress-group-list" :class="ui.list({ class: props.ui?.list })">
      <li v-for="(item, index) in props.items" :key="index" data-slot="progress-group-item" :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class] })">
        <slot :name="((item.slot || 'item') as keyof ProgressGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
          <slot :name="((item.slot ? `${item.slot}-leading` : 'item-leading') as keyof ProgressGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
            <UIcon v-if="item.icon" :name="item.icon" data-slot="progress-group-item-leading-icon" :class="ui.itemLeadingIcon({ color: itemColors[index], class: [props.ui?.itemLeadingIcon, item.ui?.itemLeadingIcon] })" :style="customColors[index] ? { color: customColors[index] } : undefined" />
            <span v-else data-slot="progress-group-item-leading-dot" :class="ui.itemLeadingDot({ color: itemColors[index], class: [props.ui?.itemLeadingDot, item.ui?.itemLeadingDot] })" :style="customColors[index] ? { backgroundColor: customColors[index] } : undefined" />
          </slot>

          <span v-if="item.label || !!slots[(item.slot ? `${item.slot}-label` : 'item-label') as keyof ProgressGroupSlots<T>]" data-slot="progress-group-item-label" :class="ui.itemLabel({ class: [props.ui?.itemLabel, item.ui?.itemLabel] })">
            <slot :name="((item.slot ? `${item.slot}-label` : 'item-label') as keyof ProgressGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
              {{ item.label }}
            </slot>
          </span>

          <span data-slot="progress-group-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
            <slot :name="((item.slot ? `${item.slot}-trailing` : 'item-trailing') as keyof ProgressGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
              {{ Math.round(percents[index] ?? 0) }}%
            </slot>
          </span>
        </slot>
      </li>
    </ul>
  </Primitive>
</template>
