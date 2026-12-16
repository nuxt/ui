<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/thead'

type ProseThead = ComponentConfig<typeof theme, AppConfig, 'thead', 'ui.prose'>

export interface ProseTheadProps {
  class?: any
  ui?: ProseThead['slots']
}

export interface ProseTheadSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseTheadProps>()

defineSlots<ProseTheadSlots>()

const props = useComponentProps('prose.thead', _props, theme)

const overrides = useComponentOverrides((ui: ProseThead['AppConfig']['ui']) => ui.prose?.thead)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <thead :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </thead>
</template>
