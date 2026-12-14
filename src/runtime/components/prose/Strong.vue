<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/strong'

type ProseStrong = ComponentConfig<typeof theme, AppConfig, 'strong', 'ui.prose'>

export interface ProseStrongProps {
  class?: any
  ui?: ProseStrong['slots']
}

export interface ProseStrongSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseStrongProps>()

defineSlots<ProseStrongSlots>()

const props = useComponentProps('prose.strong', _props, theme)

const overrides = useComponentOverrides((ui: ProseStrong['AppConfig']['ui']) => ui.prose?.strong)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <strong :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </strong>
</template>
