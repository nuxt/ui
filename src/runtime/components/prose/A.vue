<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/prose/a'
import type { ComponentConfig } from '../../types/tv'

type ProseA = ComponentConfig<typeof theme, AppConfig, 'a', 'ui.prose'>

export interface ProseAProps {
  href?: string
  target?: '_blank' | '_parent' | '_self' | '_top' | (string & object) | null | undefined
  class?: any
  ui?: { base?: any }
}

export interface ProseASlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppConfig } from '#imports'
import { useComponentProps } from '../../composables/useComponentProps'
import { tv } from '../../utils/tv'
import ULink from '../Link.vue'
import { isUnsafeLink, omit } from '../../utils'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseAProps>()

defineSlots<ProseASlots>()

const props = useComponentProps('prose.a', _props)

const appConfig = useAppConfig() as ProseA['AppConfig']

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.prose?.a || {}) }))
</script>

<template>
  <ULink :href="isUnsafeLink(props.href) ? undefined : props.href" :target="props.target" :class="ui({ class: [props.ui?.base, props.class] })" raw v-bind="isUnsafeLink($attrs.to) ? omit($attrs, ['to']) : $attrs">
    <slot />
  </ULink>
</template>
