<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/sidebar-inset'
import type { ComponentConfig } from '../types/tv'

type SidebarInset = ComponentConfig<typeof theme, AppConfig, 'sidebarInset'>

export interface SidebarInsetProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'main'
   */
  as?: any
  /**
   * The breakpoint of the Sidebar before it.
   * @defaultValue 'lg'
   */
  breakpoint?: SidebarInset['variants']['breakpoint']
  /**
   * Animate the margins with the Sidebar.
   * @defaultValue true
   */
  transition?: boolean
  class?: any
  ui?: SidebarInset['slots']
}

export interface SidebarInsetSlots {
  default?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { tv } from '../utils/tv'

const _props = withDefaults(defineProps<SidebarInsetProps>(), {
  as: 'main',
  breakpoint: 'lg',
  transition: true
})
defineSlots<SidebarInsetSlots>()

const props = useComponentProps('sidebarInset', _props, theme)

const overrides = useComponentOverrides((ui: SidebarInset['AppConfig']['ui']) => ui.sidebarInset)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  breakpoint: props.breakpoint,
  transition: props.transition
}))
</script>

<template>
  <Primitive :as="props.as" data-slot="sidebar-inset" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot />
  </Primitive>
</template>
