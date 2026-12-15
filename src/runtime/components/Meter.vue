<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { MeterOptions, MeterState, MeterValueState } from '@ui-sdk/vue/meter'
import theme from '../theme/meter'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Meter = ComponentConfig<typeof theme, AppConfig, 'meter'>

export type { MeterLabelDetails, MeterState, MeterValueState } from '@ui-sdk/vue/meter'

export interface MeterProps extends MeterOptions {
  /**
   * The element the root should render as.
   * @defaultValue 'div'
   */
  as?: PartTag
  /** The visible name of the meter. Without it, name the meter with `aria-label`. */
  label?: string
  /** Display the formatted value. */
  status?: boolean
  /**
   * @defaultValue 'md'
   */
  size?: Meter['variants']['size']
  /**
   * Any theme color, or any CSS color value for palettes outside the theme.
   * @defaultValue 'primary'
   */
  color?: Meter['variants']['color'] | (string & {})
  class?: any
  ui?: Meter['slots']
}

export interface MeterSlots {
  label?(props: MeterState): VNode[]
  value?(props: MeterValueState): VNode[]
}

</script>

<script setup lang="ts">
import { computed } from 'vue'
import { meter } from '@ui-sdk/core/meter'
import { Meter as Root, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from '@ui-sdk/vue/meter'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePartsAs } from '../utils/parts'
import { tv } from '../utils/tv'
import { useMeterParts } from '../parts/meter'

const _props = defineProps<MeterProps>()
const slots = defineSlots<MeterSlots>()

const props = useComponentProps('meter', _props, theme)

const { code } = useLocale()
const overrides = useComponentOverrides((ui: Meter['AppConfig']['ui']) => ui.meter)

const rootProps = useForwardProps(props, ['min', 'max', 'format', 'getValueLabel', 'debug'])

// The parts whose element `as` can change, ready-made for their own element
const { root: MeterRoot } = usePartsAs(meter, () => props.as, { root: ['div', Root] })

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  color: props.color as Meter['variants']['color']
}))

// The parts take the classes of their theme slot from here
useMeterParts(ui, () => props.ui)

// `tv` skips a color it doesn't know, so a value outside the theme palette adds no class
// and is applied inline instead.
// The colors the theme knows, with the ones the app config and each `<UTheme>` add
const themeColors = computed(() => Object.keys(Object.assign({ ...theme.variants?.color }, ...overrides.value.levels.map(level => level?.variants?.color))))

const customColor = computed(() => props.color && !themeColors.value.includes(props.color) ? props.color : undefined)
</script>

<template>
  <MeterRoot v-bind="rootProps" :value="props.value" :locale="props.locale ?? code" :class="props.class">
    <MeterLabel v-if="props.label || !!slots.label" v-slot="{ state }: { state: MeterState }">
      <slot name="label" v-bind="state">
        {{ props.label }}
      </slot>
    </MeterLabel>

    <MeterValue v-if="props.status || !!slots.value" v-slot="{ state }: { state: MeterValueState }">
      <slot name="value" v-bind="state">
        {{ state.text }}
      </slot>
    </MeterValue>

    <MeterTrack>
      <MeterIndicator :style="customColor ? { backgroundColor: customColor } : undefined" />
    </MeterTrack>
  </MeterRoot>
</template>
