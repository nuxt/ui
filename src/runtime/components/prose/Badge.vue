<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/badge'
import type { ComponentConfig } from '../../types/tv'

type ProseBadge = ComponentConfig<typeof theme, AppConfig, 'badge', 'ui.prose'>

export interface ProseBadgeProps {
  class?: any
  ui?: ProseBadge['slots']
}

export interface ProseBadgeSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import UBadge from '../Badge.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseBadgeProps>()

defineSlots<ProseBadgeSlots>()

const props = useComponentProps('prose.badge', _props, theme)

const overrides = useComponentOverrides((ui: ProseBadge['AppConfig']['ui']) => ui.prose?.badge)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <UBadge color="primary" variant="subtle" v-bind="omitObjectAttrs($attrs)" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot mdc-unwrap="p" />
  </UBadge>
</template>
