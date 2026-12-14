<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/tbody'

type ProseTbody = ComponentConfig<typeof theme, AppConfig, 'tbody', 'ui.prose'>

export interface ProseTbodyProps {
  class?: any
  ui?: ProseTbody['slots']
}

export interface ProseTbodySlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseTbodyProps>()

defineSlots<ProseTbodySlots>()

const props = useComponentProps('prose.tbody', _props, theme)

const overrides = useComponentOverrides((ui: ProseTbody['AppConfig']['ui']) => ui.prose?.tbody)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <tbody :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </tbody>
</template>
