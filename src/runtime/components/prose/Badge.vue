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
import { useAppConfig } from '#imports'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { tv } from '../../utils/tv'
import UBadge from '../Badge.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseBadgeProps>()

defineSlots<ProseBadgeSlots>()

const props = useComponentProps('prose.badge', _props, theme)

const appConfig = useAppConfig() as ProseBadge['AppConfig']
const overrides = useComponentOverrides(() => appConfig.ui?.prose?.badge)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// Only the props of the avatar: `avatar` can be bound from markdown, and the keys
// the avatar doesn't know would end up as attributes on its image
const avatarKeys = ['src', 'alt', 'icon', 'text', 'size', 'color', 'class', 'ui']
function withAvatar({ avatar, ...attrs }: Record<string, unknown>) {
  if (!avatar || typeof avatar !== 'object' || Array.isArray(avatar)) return attrs

  return { ...attrs, avatar: Object.fromEntries(Object.entries(avatar).filter(([key]) => avatarKeys.includes(key))) }
}
</script>

<template>
  <UBadge color="primary" variant="subtle" v-bind="withAvatar($attrs)" :class="ui.base({ class: [props.ui?.base, props.class] })">
    <slot mdc-unwrap="p" />
  </UBadge>
</template>
