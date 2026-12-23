<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/tr'

type ProseTr = ComponentConfig<typeof theme, AppConfig, 'tr', 'ui.prose'>

export interface ProseTrProps {
  class?: any
  ui?: ProseTr['slots']
}

export interface ProseTrSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseTrProps>()

defineSlots<ProseTrSlots>()

const props = useComponentProps('prose.tr', _props, theme)

const overrides = useComponentOverrides((ui: ProseTr['AppConfig']['ui']) => ui.prose?.tr)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <tr :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </tr>
</template>
