<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/empty'
import type { ComponentConfig } from '../types/tv'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { AvatarProps } from './Avatar.vue'

type Empty = ComponentConfig<typeof theme, AppConfig, 'empty'>

export interface EmptyProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any | { root?: any, title?: any }
  /**
   * The icon displayed above the title.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps
  /** When `true`, the loading icon will be displayed. */
  loading?: boolean
  /**
   * The icon when the `loading` prop is `true`.
   * @defaultValue appConfig.ui.icons.loading
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  title?: string
  description?: string
  /**
   * Display a list of Button in the body.
   */
  actions?: ButtonProps[]
  /**
   * @defaultValue 'outline'
   */
  variant?: Empty['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Empty['variants']['size']
  class?: any
  ui?: Empty['slots']
}

export interface EmptySlots {
  header?(props?: {}): VNode[]
  leading?(props: { ui: Empty['ui'] }): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  body?(props?: {}): VNode[]
  actions?(props?: {}): VNode[]
  footer?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { resolveAs } from '../utils'
import { tv } from '../utils/tv'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'

const _props = defineProps<EmptyProps>()
const slots = defineSlots<EmptySlots>()

const props = useComponentProps('empty', _props, theme)

const appConfig = useThemeConfig() as Empty['AppConfig']
const overrides = useComponentOverrides((ui: Empty['AppConfig']['ui']) => ui.empty)

const iconName = computed(() => props.loading ? (props.loadingIcon || appConfig.ui.icons.loading) : props.icon)

// The avatar goes a few sizes up through its own `size`, so `avatar.size` still wins
const avatarSizes: Record<string, AvatarProps['size']> = { xs: 'md', sm: 'lg', md: 'xl', lg: '2xl', xl: '3xl' }
const avatarSize = computed(() => avatarSizes[props.size ?? 'md'])

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs(props.as, { root: 'div', title: 'h2' }))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  variant: props.variant,
  size: props.size,
  loading: props.loading
}))
</script>

<template>
  <Primitive :as="as.root" :aria-busy="props.loading ? 'true' : undefined" data-slot="empty" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div v-if="!!slots.header || (iconName || props.avatar || !!slots.leading) || (props.title || !!slots.title) || (props.description || !!slots.description)" data-slot="empty-header" :class="ui.header({ class: props.ui?.header })">
      <slot name="header">
        <slot name="leading" :ui="ui">
          <UAvatar
            v-if="iconName || props.avatar"
            :icon="iconName"
            :size="avatarSize"
            v-bind="typeof props.avatar === 'object' ? props.avatar : {}"
            data-slot="empty-avatar"
            :class="ui.avatar({ class: props.ui?.avatar })"
          />
        </slot>

        <Primitive v-if="props.title || !!slots.title" :as="as.title" data-slot="empty-title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </Primitive>

        <div v-if="props.description || !!slots.description" data-slot="empty-description" :class="ui.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>
      </slot>
    </div>

    <div v-if="!!slots.body || (props.actions?.length || !!slots.actions)" data-slot="empty-body" :class="ui.body({ class: props.ui?.body })">
      <slot name="body">
        <div v-if="props.actions?.length || !!slots.actions" data-slot="empty-actions" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions">
            <UButton v-for="(action, index) in props.actions" :key="index" :size="props.size" v-bind="action" />
          </slot>
        </div>
      </slot>
    </div>

    <div v-if="!!slots.footer" data-slot="empty-footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" />
    </div>
  </Primitive>
</template>
