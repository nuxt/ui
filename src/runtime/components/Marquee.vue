<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/marquee'
import type { ComponentConfig } from '../types/tv'

type Marquee = ComponentConfig<typeof theme, AppConfig, 'marquee'>

export interface MarqueeProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * Pause the marquee on hover.
   * @defaultValue false
   */
  pauseOnHover?: boolean
  /**
   * Reverse the direction of the marquee.
   * @defaultValue false
   */
  reverse?: boolean
  /**
   * The orientation of the marquee.
   * @defaultValue 'horizontal'
   */
  orientation?: Marquee['variants']['orientation']
  /**
   * The number of times the marquee should repeat.
   * @defaultValue 4
   */
  repeat?: number
  /**
   * Display an overlay on the marquee.
   * @defaultValue true
   */
  overlay?: boolean
  class?: any
  ui?: Marquee['slots']
}

export interface MarqueeSlots {
  default?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { tv } from '../utils/tv'

const _props = withDefaults(defineProps<MarqueeProps>(), {
  orientation: 'horizontal',
  repeat: 4,
  overlay: true
})
defineSlots<MarqueeSlots>()

const props = useComponentProps('marquee', _props, theme)

const overrides = useComponentOverrides((ui: Marquee['AppConfig']['ui']) => ui.marquee)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  pauseOnHover: props.pauseOnHover,
  orientation: props.orientation,
  reverse: props.reverse,
  overlay: props.overlay
}))
</script>

<template>
  <Primitive :as="props.as" :data-orientation="props.orientation" data-slot="marquee" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div
      v-for="i in props.repeat"
      :key="i"
      :aria-hidden="i > 1 ? 'true' : undefined"
      :inert="i > 1 || undefined"
      data-slot="marquee-content"
      :class="ui.content({ class: [props.ui?.content] })"
    >
      <slot />
    </div>
  </Primitive>
</template>
