<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/banner'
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
   * `{ size: 'xs', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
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
import { computed, ref, onMounted, onBeforeUnmount, useId } from 'vue'
import { createLocalStorage } from '@ui-sdk/core'
import { Primitive } from '../utils/primitive'
import { useHead } from '#imports'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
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

const props = useComponentProps('banner', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Banner['AppConfig']
const overrides = useComponentOverrides((ui: Banner['AppConfig']['ui']) => ui.banner)
const prefix = usePrefix()

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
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

// The script in the head hides a dismissed banner before hydration, through a CSS variable kept in sync here
function setDismissed(dismissed: boolean) {
  isVisible.value = !dismissed
  if (dismissed) {
    document.documentElement.style.setProperty(`--${id.value}-display`, 'none')
  } else {
    document.documentElement.style.removeProperty(`--${id.value}-display`)
  }
}

let storage: ReturnType<typeof createLocalStorage> | undefined
let unsubscribe: (() => void) | undefined

onMounted(() => {
  if (!hasPersistence.value) {
    return
  }

  storage = createLocalStorage(id.value)
  setDismissed(storage.get() === 'true')

  // A dismissal in another tab, or by a banner with the same `id`, reaches this one too
  unsubscribe = storage.subscribe(value => setDismissed(value === 'true'))
})

onBeforeUnmount(() => unsubscribe?.())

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
  storage?.set('true')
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
    :data-slot="($attrs['data-slot'] as string | undefined) ?? 'banner'"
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

    <UContainer data-slot="banner-container" :class="ui.container({ class: props.ui?.container })">
      <div data-slot="banner-start" :class="ui.start({ class: props.ui?.start })" />

      <div data-slot="banner-center" :class="ui.center({ class: props.ui?.center })">
        <slot name="leading" :ui="ui">
          <UIcon v-if="props.icon" :name="props.icon" data-slot="banner-icon" :class="ui.icon({ class: props.ui?.icon })" />
        </slot>

        <div v-if="props.title || !!slots.title" data-slot="banner-title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </div>

        <div v-if="props.actions?.length || !!slots.actions" data-slot="banner-actions" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions">
            <UButton v-for="(action, index) in props.actions" :key="index" color="neutral" size="xs" v-bind="action" />
          </slot>
        </div>
      </div>

      <div data-slot="banner-end" :class="ui.end({ class: props.ui?.end })">
        <slot name="close" :ui="ui">
          <UButton
            v-if="props.close"
            :icon="props.closeIcon || appConfig.ui.icons.close"
            size="xs"
            color="neutral"
            variant="ghost"
            :aria-label="t('banner.close')"
            v-bind="(typeof props.close === 'object' ? props.close : {})"
            data-slot="banner-close"
            :class="ui.close({ class: props.ui?.close })"
            @click="onClose"
          />
        </slot>
      </div>
    </UContainer>
  </Primitive>
</template>
