<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '#build/ui/prose/table'

type ProseTable = ComponentConfig<typeof theme, AppConfig, 'table', 'ui.prose'>

export interface ProseTableProps {
  class?: any
  ui?: ProseTable['slots']
}

export interface ProseTableSlots {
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

const _props = defineProps<ProseTableProps>()

defineSlots<ProseTableSlots>()

const props = useComponentProps('prose.table', _props)

const appConfig = useAppConfig() as ProseTable['AppConfig']

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.prose?.table || {}) })())
</script>

<template>
  <div :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitUnsafeKeys($attrs)">
    <table :class="ui.base({ class: props.ui?.base })">
      <slot />
    </table>
  </div>
</template>
