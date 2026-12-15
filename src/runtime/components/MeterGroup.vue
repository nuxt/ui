<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { MeterOptions } from '@ui-sdk/vue/meter'
import theme from '../theme/meter-group'
import type { IconProps } from './Icon.vue'
import type { DynamicSlots } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type MeterGroup = ComponentConfig<typeof theme, AppConfig, 'meterGroup'>

/**
 * A segment of the bar, with the fields Nuxt UI renders. Each one is UI SDK's `Meter`:
 * a reading of `value` out of the group's `max`.
 */
interface MeterGroupItemBase {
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
  color?: MeterGroup['variants']['color'] | (string & {})
  slot?: string
  class?: any
  ui?: Partial<Pick<MeterGroup['slots'], 'meter' | 'item' | 'itemLeadingIcon' | 'itemLeadingDot' | 'itemLabel' | 'itemTrailing'>>
}

/**
 * An item with the custom fields `TMeta` adds, like `MeterGroupItem<{ unit: string }>`.
 * They reach the slots typed.
 */
export type MeterGroupItem<TMeta extends object = {}> = MeterGroupItemBase & TMeta

export interface MeterGroupProps<T extends MeterGroupItem = MeterGroupItem> extends Pick<MeterOptions, 'format' | 'locale'> {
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
  /** Display the summed value, formatted like the readings. */
  status?: boolean
  /**
   * @defaultValue 'md'
   */
  size?: MeterGroup['variants']['size']
  /**
   * Any theme color, or any CSS color value for palettes outside the theme.
   * @defaultValue 'primary'
   */
  color?: MeterGroup['variants']['color'] | (string & {})
  /**
   * The orientation of the bar.
   * @defaultValue 'horizontal'
   */
  orientation?: MeterGroup['variants']['orientation']
  class?: any
  ui?: MeterGroup['slots']
}

type SlotProps<T extends MeterGroupItem> = (props: { item: T, index: number, percent: number }) => VNode[]

export type MeterGroupSlots<T extends MeterGroupItem = MeterGroupItem> = {
  'status'?: (props: { percent: number }) => VNode[]
  'item'?: SlotProps<T>
  'item-leading'?: SlotProps<T>
  'item-label'?: SlotProps<T>
  'item-trailing'?: SlotProps<T>
} & DynamicSlots<T, 'leading' | 'label' | 'trailing', { index: number, percent: number }>

</script>

<script setup lang="ts" generic="T extends MeterGroupItem">
import { computed } from 'vue'
import { Meter } from '@ui-sdk/vue/meter'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { tv } from '../utils/tv'
import { meter } from '@ui-sdk/core/meter'
import { formatNumber } from '@ui-sdk/core/number'
import { usePartClasses } from '../utils/parts'
import { resolveColor } from '../utils'
import UIcon from './Icon.vue'

const _props = withDefaults(defineProps<MeterGroupProps<T>>(), {
  max: 100,
  orientation: 'horizontal'
})
const slots = defineSlots<MeterGroupSlots<T>>()

const props = useComponentProps<MeterGroupProps<T>>('meterGroup', _props, theme)

const { code } = useLocale()
const overrides = useComponentOverrides((ui: MeterGroup['AppConfig']['ui']) => ui.meterGroup)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  color: props.color as MeterGroup['variants']['color'],
  orientation: props.orientation
}))

// The parts take the classes of their theme slot from here
usePartClasses([[meter, { root: 'meter' }]], () => ui.value, () => props.ui, { variants: ['color'] })

// Each segment's share of the bar, the way UI SDK places the reading of its meter between 0 and `max`
const percents = computed(() => (props.items ?? []).map((item) => {
  const value = Number(item.value) || 0
  const max = props.max ?? 100

  return max > 0 ? Math.min(Math.max(value, 0), max) / max * 100 : (value >= max ? 100 : 0)
}))

const percent = computed(() => Math.min(100, Math.round(percents.value.reduce((total, value) => total + value, 0))))

const locale = computed(() => props.locale ?? code.value)

// A reading the way its meter reads it to screen readers: the share of `max` as a percent
// in the locale, or with a `format` of another style or a function, the value itself
function formatReading(value: number, share: number) {
  const format = props.format
  if (typeof format === 'function' || (format && format.style !== 'percent')) {
    return formatNumber(value, locale.value, format)
  }
  return formatNumber(share / 100, locale.value, format ?? { style: 'percent' })
}

// The list shows them hidden from screen readers, since each meter already reads its own,
// unless an `#item-trailing` slot puts something else there
const readings = computed(() => (props.items ?? []).map((item, index) => formatReading(Number(item.value) || 0, percents.value[index] ?? 0)))

const total = computed(() => formatReading(
  (props.items ?? []).reduce((sum, item) => sum + (Number(item.value) || 0), 0),
  Math.min(100, percents.value.reduce((sum, value) => sum + value, 0))
))

// The theme reads the size off `--percent` so `ui.status` can override it, an inline
// `width` would win over the class.
const statusStyle = computed(() => ({ '--percent': `${percent.value}%` }))

// A color the theme doesn't list is applied inline. `tv` gives a name its scope, which
// only has a rule for a color added with the `@nuxt/ui/colors` plugin, and adds no class
// for any other CSS color.
// The colors the theme knows, with the ones the app config and each `<UTheme>` add
const themeColors = computed(() => Object.keys(Object.assign({ ...theme.variants?.color }, ...overrides.value.levels.map(level => level?.variants?.color))))

const itemColors = computed(() => (props.items ?? []).map(item => (item.color || props.color) as MeterGroup['variants']['color']))

const customColors = computed(() => itemColors.value.map(color => color && !themeColors.value.includes(color) ? resolveColor(color) : undefined))

const hasList = computed(() => !!props.items?.length
  && (props.items.some(item => item.label || item.icon || item.slot)
    || !!slots.item || !!slots['item-leading'] || !!slots['item-label'] || !!slots['item-trailing']))
</script>

<template>
  <Primitive :as="props.as" :data-orientation="props.orientation" data-slot="meter-group" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div v-if="props.status || !!slots.status" data-slot="meter-group-status" :class="ui.status({ class: props.ui?.status })" :style="statusStyle">
      <slot name="status" :percent="percent">
        {{ total }}
      </slot>
    </div>

    <div data-slot="meter-group-track" :class="ui.track({ class: props.ui?.track })">
      <!-- A meter alone, no track or indicator: its size along the bar is its share, from `--meter-value` -->
      <Meter
        v-for="(item, index) in props.items"
        :key="index"
        :value="Number(item.value) || 0"
        :max="props.max"
        :format="props.format"
        :locale="props.locale ?? code"
        :aria-label="item.label"
        :color="itemColors[index]"
        :class="item.ui?.meter"
        :style="customColors[index] ? { backgroundColor: customColors[index] } : undefined"
      />
    </div>

    <ul v-if="hasList" data-slot="meter-group-list" :class="ui.list({ class: props.ui?.list })">
      <li v-for="(item, index) in props.items" :key="index" data-slot="meter-group-item" :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class] })">
        <slot :name="((item.slot || 'item') as keyof MeterGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
          <slot :name="((item.slot ? `${item.slot}-leading` : 'item-leading') as keyof MeterGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
            <UIcon v-if="item.icon" :name="item.icon" data-slot="meter-group-item-leading-icon" :class="ui.itemLeadingIcon({ color: itemColors[index], class: [props.ui?.itemLeadingIcon, item.ui?.itemLeadingIcon] })" :style="customColors[index] ? { color: customColors[index] } : undefined" />
            <span v-else data-slot="meter-group-item-leading-dot" :class="ui.itemLeadingDot({ color: itemColors[index], class: [props.ui?.itemLeadingDot, item.ui?.itemLeadingDot] })" :style="customColors[index] ? { backgroundColor: customColors[index] } : undefined" />
          </slot>

          <span v-if="item.label || !!slots[(item.slot ? `${item.slot}-label` : 'item-label') as keyof MeterGroupSlots<T>]" data-slot="meter-group-item-label" :class="ui.itemLabel({ class: [props.ui?.itemLabel, item.ui?.itemLabel] })">
            <slot :name="((item.slot ? `${item.slot}-label` : 'item-label') as keyof MeterGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
              {{ item.label }}
            </slot>
          </span>

          <span data-slot="meter-group-item-trailing" :aria-hidden="slots[(item.slot ? `${item.slot}-trailing` : 'item-trailing') as keyof MeterGroupSlots<T>] ? undefined : 'true'" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
            <slot :name="((item.slot ? `${item.slot}-trailing` : 'item-trailing') as keyof MeterGroupSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :percent="percents[index] ?? 0">
              {{ readings[index] }}
            </slot>
          </span>
        </slot>
      </li>
    </ul>
  </Primitive>
</template>
