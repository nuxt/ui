<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '#build/ui/prose/ol'

type ProseOl = ComponentConfig<typeof theme, AppConfig, 'ol', 'ui.prose'>

export interface ProseOlProps {
  class?: any
  ui?: { base?: any }
}

export interface ProseOlSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppConfig } from '#imports'
import { useComponentProps } from '../../composables/useComponentProps'
import { tv } from '../../utils/tv'
import { omitUnsafeKeys } from '../../utils'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseOlProps>()

defineSlots<ProseOlSlots>()

const props = useComponentProps('prose.ol', _props)

const appConfig = useAppConfig() as ProseOl['AppConfig']

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.prose?.ol || {}) }))
</script>

<template>
  <ol :class="ui({ class: [props.ui?.base, props.class] })" v-bind="omitUnsafeKeys($attrs)">
    <slot />
  </ol>
</template>
