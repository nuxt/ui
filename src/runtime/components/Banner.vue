<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/banner'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkProps, LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Banner = ComponentConfig<typeof theme, AppConfig, 'banner'>

export interface BannerProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * A unique id saved to local storage to remember if the banner has been dismissed.
   * Without an explicit id, the banner will not be persisted and will reappear on page reload.
   */
  id?: string
  /**
   * The icon displayed next to the title.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  title?: string
  /**
   * Display a list of actions next to the title.
   * `{ color: 'neutral', size: 'xs' }`{lang="ts-type"}
   */
  actions?: ButtonProps[]
  to?: LinkProps['to']
  target?: LinkProps['target']
  /**
   * @defaultValue 'primary'
   */
  color?: Banner['variants']['color']
  /**
   * Display a close button to dismiss the banner.
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @emits `close`
   * @defaultValue false
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  class?: any
  ui?: Banner['slots']
}

export interface BannerSlots {
  leading?(props: { ui: Banner['ui'] }): VNode[]
  title?(props?: {}): VNode[]
  actions?(props?: {}): VNode[]
  close?(props: { ui: Banner['ui'] }): VNode[]
}

export interface BannerEmits {
  close: []
}
</script>

<script setup lang="ts">
import { computed, ref, onMounted, useId } from 'vue'
import { Primitive } from 'reka-ui'
import { useHead, useAppConfig } from '#imports'
import { injectThemeContext, useComponentProps } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { tv } from '../utils/tv'
import ULink from './Link.vue'
import UContainer from './Container.vue'
import UIcon from './Icon.vue'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<BannerProps>()
const slots = defineSlots<BannerSlots>()
const emits = defineEmits<BannerEmits>()

const props = useComponentProps('banner', _props)

const { t } = useLocale()
const appConfig = useAppConfig() as Banner['AppConfig']
const prefix = usePrefix()

const { defaults } = injectThemeContext()
const neutralCloseVariant = computed(() => {
  const close = typeof props.close === 'object' ? props.close : {}
  const button = defaults.value.button
  const color = 'color' in close ? close.color ?? button?.color ?? appConfig.ui?.button?.defaultVariants?.color : 'neutral'
  const variant = 'variant' in close ? close.variant ?? button?.variant ?? appConfig.ui?.button?.defaultVariants?.variant : 'ghost'

  if (button?.active) {
    return (close.activeColor ?? button.activeColor ?? color) === 'neutral' ? close.activeVariant ?? button.activeVariant ?? variant : undefined
  }

  return color === 'neutral' ? variant : undefined
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.banner || {}) })({
  color: props.color,
  to: !!props.to
}))

const instanceId = useId()
// eslint-disable-next-line vue/no-dupe-keys
const id = computed(() => {
  const rawId = props.id || instanceId
  // Sanitize to only allow safe characters for CSS custom properties and selectors
  return `banner-${rawId.replace(/[^\w-]/g, '-')}`
})
const isVisible = ref(true)
const hasPersistence = computed(() => !!props.id)

onMounted(() => {
  if (hasPersistence.value && typeof localStorage !== 'undefined') {
    const isClosed = localStorage.getItem(id.value) === 'true'
    isVisible.value = !isClosed
  }
})

useHead(() => {
  if (!hasPersistence.value) return {}

  return {
    script: [{
      key: `prehydrate-banner-${id.value}`,
      innerHTML: `
        (function() {
          try {
            if (localStorage.getItem(${JSON.stringify(id.value)}) === 'true') {
              document.documentElement.style.setProperty('--${id.value}-display', 'none');
            }
          } catch (e) {}
        })();
      `.replace(/\s+/g, ' '),
      type: 'text/javascript',
      tagPosition: 'head'
    }],
    style: [{
      key: `banner-style-${id.value}`,
      innerHTML: `.banner[data-banner-id="${id.value}"] { display: var(--${id.value}-display, block); }`,
      tagPosition: 'head'
    }]
  }
})

function onClose() {
  if (hasPersistence.value) {
    localStorage.setItem(id.value, 'true')
    document.documentElement.style.setProperty(`--${id.value}-display`, 'none')
  }
  isVisible.value = false
  emits('close')
}
</script>

<template>
  <Primitive
    v-show="isVisible"
    :as="props.as"
    v-bind="!props.to ? $attrs : {}"
    class="banner"
    :data-banner-id="id"
    :data-slot="($attrs['data-slot'] as string | undefined) ?? 'root'"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
  >
    <ULink
      v-if="props.to"
      :aria-label="props.title"
      v-bind="{ 'to': props.to, 'target': props.target, ...$attrs, 'data-slot': undefined }"
      :class="prefix('focus:outline-none')"
      raw
    >
      <span :class="prefix('absolute inset-0')" aria-hidden="true" />
    </ULink>

    <UContainer data-slot="container" :class="ui.container({ class: props.ui?.container })">
      <div data-slot="left" :class="ui.left({ class: props.ui?.left })" />

      <div data-slot="center" :class="ui.center({ class: props.ui?.center })">
        <slot name="leading" :ui="ui">
          <UIcon v-if="props.icon" :name="props.icon" data-slot="icon" :class="ui.icon({ class: props.ui?.icon })" />
        </slot>

        <div v-if="props.title || !!slots.title" data-slot="title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </div>

        <div v-if="props.actions?.length || !!slots.actions" data-slot="actions" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions">
            <UButton v-for="(action, index) in props.actions" :key="index" color="neutral" size="xs" v-bind="action" />
          </slot>
        </div>
      </div>

      <div data-slot="right" :class="ui.right({ class: props.ui?.right })">
        <slot name="close" :ui="ui">
          <UButton
            v-if="props.close"
            :icon="props.closeIcon || appConfig.ui.icons.close"
            size="md"
            color="neutral"
            variant="ghost"
            :aria-label="t('banner.close')"
            v-bind="(typeof props.close === 'object' ? props.close : {})"
            data-slot="close"
            :class="ui.close({ neutralCloseVariant, class: props.ui?.close })"
            @click="onClose"
          />
        </slot>
      </div>
    </UContainer>
  </Primitive>
</template>
