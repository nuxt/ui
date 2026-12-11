<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/page'
import type { ComponentConfig } from '../types/tv'

type Page = ComponentConfig<typeof theme, AppConfig, 'page'>

export interface PageProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  class?: any
  ui?: Page['slots']
}

export interface PageSlots {
  start?(props?: {}): VNode[]
  default?(props?: {}): VNode[]
  end?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, onBeforeUpdate, shallowRef } from 'vue'
import { Primitive, Slot } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { tv } from '../utils/tv'

const _props = defineProps<PageProps>()
const slots = defineSlots<PageSlots>()

const props = useComponentProps('page', _props, theme)

const overrides = useComponentOverrides((ui: Page['AppConfig']['ui']) => ui.page)

const hasStart = shallowRef(!!slots.start)
const hasEnd = shallowRef(!!slots.end)

onBeforeUpdate(() => {
  hasStart.value = !!slots.start
  hasEnd.value = !!slots.end
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  start: hasStart.value,
  end: hasEnd.value
}))
</script>

<template>
  <Primitive :as="props.as" data-slot="page" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <Slot v-if="!!slots.start" data-slot="page-start" :class="ui.start({ class: props.ui?.start })">
      <slot name="start" />
    </Slot>

    <div data-slot="page-center" :class="ui.center({ class: props.ui?.center })">
      <slot />
    </div>

    <Slot v-if="!!slots.end" data-slot="page-end" :class="ui.end({ class: props.ui?.end })">
      <slot name="end" />
    </Slot>
  </Primitive>
</template>
