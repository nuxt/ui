<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/code'

type ProseCode = ComponentConfig<typeof theme, AppConfig, 'code', 'ui.prose'>

export interface ProseCodeProps {
  lang?: string
  /**
   * @defaultValue 'neutral'
   */
  color?: ProseCode['variants']['color']
  class?: any
  ui?: ProseCode['slots']
}

export interface ProseCodeSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseCodeProps>()

defineSlots<ProseCodeSlots>()

const props = useComponentProps('prose.code', _props, theme)

const overrides = useComponentOverrides((ui: ProseCode['AppConfig']['ui']) => ui.prose?.code)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({ color: props.color }))
</script>

<template>
  <code :class="ui.root({ class: [props.ui?.root, (props.class || '').split(',').join(' ')] })" v-bind="omitObjectAttrs($attrs)">
    <slot />
  </code>
</template>
