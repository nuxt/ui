<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/a'
import type { ComponentConfig } from '../../types/tv'

type ProseA = ComponentConfig<typeof theme, AppConfig, 'a', 'ui.prose'>

export interface ProseAProps {
  href?: string
  target?: '_blank' | '_parent' | '_self' | '_top' | (string & object) | null | undefined
  class?: any
  ui?: ProseA['slots']
}

export interface ProseASlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { isUnsafeLink, omit, omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import ULink from '../Link.vue'
import { isUnsafeLink, omit } from '../../utils'

defineOptions({ inheritAttrs: false })

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseAProps>()

defineSlots<ProseASlots>()

const props = useComponentProps('prose.a', _props, theme)

const overrides = useComponentOverrides((ui: ProseA['AppConfig']['ui']) => ui.prose?.a)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <ULink
    :href="isUnsafeLink(props.href) ? undefined : props.href"
    :target="props.target"
    :to="typeof $attrs.to === 'string' && !isUnsafeLink($attrs.to) ? $attrs.to : undefined"
    :class="ui.base({ class: [props.ui?.base, props.class] })"
    raw
    v-bind="omitObjectAttrs(omit($attrs, ['to']))"
  >
    <slot />
  </ULink>
</template>
