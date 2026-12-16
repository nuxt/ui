<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/dashboard-toolbar'
import type { ComponentConfig } from '../types/tv'

type DashboardToolbar = ComponentConfig<typeof theme, AppConfig, 'dashboardToolbar'>

export interface DashboardToolbarProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  class?: any
  ui?: DashboardToolbar['slots']
}

export interface DashboardToolbarSlots {
  default?(props?: {}): VNode[]
  start?(props?: {}): VNode[]
  end?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { tv } from '../utils/tv'

const _props = defineProps<DashboardToolbarProps>()

defineSlots<DashboardToolbarSlots>()

const props = useComponentProps('dashboardToolbar', _props, theme)

const overrides = useComponentOverrides((ui: DashboardToolbar['AppConfig']['ui']) => ui.dashboardToolbar)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <Primitive :as="props.as" data-slot="dashboard-toolbar" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot>
      <div data-slot="dashboard-toolbar-start" :class="ui.start({ class: [props.ui?.start] })">
        <slot name="start" />
      </div>

      <div data-slot="dashboard-toolbar-end" :class="ui.end({ class: [props.ui?.end] })">
        <slot name="end" />
      </div>
    </slot>
  </Primitive>
</template>
