<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/button-group'
import type { ComponentConfig } from '../types/tv'

type ButtonGroup = ComponentConfig<typeof theme, AppConfig, 'buttonGroup'>

export interface ButtonGroupProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * @defaultValue 'md'
   */
  size?: ButtonGroup['variants']['size']
  /**
   * The orientation the buttons are laid out.
   * @defaultValue 'horizontal'
   */
  orientation?: ButtonGroup['variants']['orientation']
  class?: any
  ui?: ButtonGroup['slots']
}

export interface ButtonGroupSlots {
  default?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { provide, computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { buttonGroupInjectionKey } from '../composables/useButtonGroup'
import { tv } from '../utils/tv'

const _props = withDefaults(defineProps<ButtonGroupProps>(), {
  orientation: 'horizontal'
})
defineSlots<ButtonGroupSlots>()

const props = useComponentProps('buttonGroup', _props, theme)

// What the group passes down to its children: without `theme`, the proxy leaves
// out the `'*'` and `app.config.ui.defaultVariants` defaults, which each child
// applies itself, so a child's own `<UTheme :props>` key still beats them
const providedProps = useComponentProps('buttonGroup', _props)

const overrides = useComponentOverrides((ui: ButtonGroup['AppConfig']['ui']) => ui.buttonGroup)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({ orientation: props.orientation }))

provide(buttonGroupInjectionKey, computed(() => ({
  orientation: props.orientation,
  size: providedProps.size
})))
</script>

<template>
  <Primitive :as="props.as" :data-orientation="props.orientation" data-slot="button-group" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot />
  </Primitive>
</template>
