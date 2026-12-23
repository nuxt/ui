<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/li'

type ProseLi = ComponentConfig<typeof theme, AppConfig, 'li', 'ui.prose'>

export interface ProseLiProps {
  class?: any
  ui?: ProseLi['slots']
}

export interface ProseLiSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseLiProps>()

defineSlots<ProseLiSlots>()

const props = useComponentProps('prose.li', _props, theme)

const overrides = useComponentOverrides((ui: ProseLi['AppConfig']['ui']) => ui.prose?.li)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <li :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </li>
</template>
