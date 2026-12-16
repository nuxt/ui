<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/blockquote'

type ProseBlockquote = ComponentConfig<typeof theme, AppConfig, 'blockquote', 'ui.prose'>

export interface ProseBlockquoteProps {
  class?: any
  ui?: ProseBlockquote['slots']
}

export interface ProseBlockquoteSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseBlockquoteProps>()

defineSlots<ProseBlockquoteSlots>()

const props = useComponentProps('prose.blockquote', _props, theme)

const overrides = useComponentOverrides((ui: ProseBlockquote['AppConfig']['ui']) => ui.prose?.blockquote)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <blockquote :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </blockquote>
</template>
