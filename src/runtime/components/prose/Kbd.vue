<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/kbd'
import type { ComponentConfig } from '../../types/tv'

type ProseKbd = ComponentConfig<typeof theme, AppConfig, 'kbd', 'ui.prose'>

export interface ProseKbdProps {
  value?: string
  class?: any
  ui?: ProseKbd['slots']
}

export interface ProseKbdSlots {
  default?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import UKbd from '../Kbd.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseKbdProps>()
defineSlots<ProseKbdSlots>()

const props = useComponentProps('prose.kbd', _props, theme)

const overrides = useComponentOverrides((ui: ProseKbd['AppConfig']['ui']) => ui.prose?.kbd)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <UKbd :value="props.value" :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </UKbd>
</template>
