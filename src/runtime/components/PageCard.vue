<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/page-card'
import type { IconProps } from './Icon.vue'
import type { LinkProps } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type PageCard = ComponentConfig<typeof theme, AppConfig, 'pageCard'>

export interface PageCardProps {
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
  title?: string
  description?: string
  /**
   * The orientation of the page card.
   * @defaultValue 'vertical'
   */
  orientation?: PageCard['variants']['orientation']
  /**
   * Reverse the order of the default slot.
   * @defaultValue false
   */
  reverse?: boolean
  /**
   * Display a line around the page card.
   */
  highlight?: boolean
  /**
   * @defaultValue 'primary'
   */
  highlightColor?: PageCard['variants']['highlightColor']
  /**
   * Display a spotlight effect that follows your mouse cursor and highlights borders on hover.
   */
  spotlight?: boolean
  /**
   * @defaultValue 'primary'
   */
  spotlightColor?: PageCard['variants']['spotlightColor']
  /**
   * @defaultValue 'outline'
   */
  variant?: PageCard['variants']['variant']
  to?: LinkProps['to']
  target?: LinkProps['target']
  onClick?: (event: MouseEvent) => void
  class?: any
  ui?: PageCard['slots']
}

export interface PageCardSlots {
  header?(props?: {}): VNode[]
  body?(props?: {}): VNode[]
  leading?(props: { ui: PageCard['ui'] }): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  footer?(props?: {}): VNode[]
  default?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, effectScope, ref, shallowRef, watch, onMounted, onBeforeUnmount } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { useSpotlight } from '../composables/useSpotlight'
import { getSlotChildrenText, resolveAs } from '../utils'
import { tv } from '../utils/tv'
import { requestIdleCallback, cancelIdleCallback } from '../utils/prefetch'
import ULink from './Link.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<PageCardProps>(), {
  orientation: 'vertical'
})
const slots = defineSlots<PageCardSlots>()

const props = useComponentProps('pageCard', _props, theme)

const { t } = useLocale()

const cardRef = ref<HTMLElement>()

const overrides = useComponentOverrides((ui: PageCard['AppConfig']['ui']) => ui.pageCard)

const idle = ref(false)
let idleId: ReturnType<typeof requestIdleCallback>

onMounted(() => {
  idleId = requestIdleCallback(() => {
    idle.value = true
  })
})

onBeforeUnmount(() => {
  cancelIdleCallback(idleId)
})

const mouse = shallowRef<ReturnType<typeof useSpotlight>>()

watch(() => props.spotlight && idle.value, (enabled, _, onCleanup) => {
  if (!enabled) {
    return
  }
  const scope = effectScope(true)
  mouse.value = scope.run(() => useSpotlight(() => {
    // Read `as` to establish reactive dependency: the root element changes with it
    void as.value.root
    return cardRef.value
  }))
  onCleanup(() => {
    scope.stop()
    mouse.value = undefined
  })
})

const elementX = computed(() => mouse.value?.elementX.value ?? 0)
const elementY = computed(() => mouse.value?.elementY.value ?? 0)
const prefix = usePrefix()

// eslint-disable-next-line vue/no-dupe-keys
const spotlight = computed(() => props.spotlight && (elementX.value !== 0 || elementY.value !== 0))

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs(props.as, { root: 'div', title: 'div' }))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  reverse: props.reverse,
  variant: props.variant,
  to: !!props.to || !!props.onClick,
  title: !!props.title || !!slots.title,
  highlight: props.highlight,
  highlightColor: props.highlightColor,
  spotlight: spotlight.value,
  spotlightColor: props.spotlightColor
}))

const ariaLabel = computed(() => {
  const slotText = slots.title && getSlotChildrenText(slots.title())
  return (slotText || props.title || t('pageCard.link')).trim()
})
</script>

<template>
  <Primitive
    ref="cardRef"
    :as="as.root"
    v-bind="!props.to && !props.onClick ? $attrs : {}"
    :data-orientation="props.orientation"
    :data-slot="($attrs['data-slot'] as string | undefined) ?? 'page-card'"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :style="spotlight && { '--spotlight-x': `${elementX}px`, '--spotlight-y': `${elementY}px` }"
    @click="props.onClick"
  >
    <div v-if="props.spotlight" data-slot="page-card-spotlight" :class="ui.spotlight({ class: props.ui?.spotlight })" />

    <div data-slot="page-card-container" :class="ui.container({ class: props.ui?.container })">
      <div v-if="!!slots.header || (props.icon || !!slots.leading) || !!slots.body || (props.title || !!slots.title) || (props.description || !!slots.description) || !!slots.footer" data-slot="page-card-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
        <div v-if="!!slots.header" data-slot="page-card-header" :class="ui.header({ class: props.ui?.header })">
          <slot name="header" />
        </div>

        <div v-if="props.icon || !!slots.leading" data-slot="page-card-leading" :class="ui.leading({ class: props.ui?.leading })">
          <slot name="leading" :ui="ui">
            <UIcon v-if="props.icon" :name="props.icon" data-slot="page-card-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
          </slot>
        </div>

        <div v-if="!!slots.body || (props.title || !!slots.title) || (props.description || !!slots.description)" data-slot="page-card-body" :class="ui.body({ class: props.ui?.body })">
          <slot name="body">
            <Primitive v-if="props.title || !!slots.title" :as="as.title" data-slot="page-card-title" :class="ui.title({ class: props.ui?.title })">
              <slot name="title">
                {{ props.title }}
              </slot>
            </Primitive>

            <div v-if="props.description || !!slots.description" data-slot="page-card-description" :class="ui.description({ class: props.ui?.description })">
              <slot name="description">
                {{ props.description }}
              </slot>
            </div>
          </slot>
        </div>

        <div v-if="!!slots.footer" data-slot="page-card-footer" :class="ui.footer({ class: props.ui?.footer })">
          <slot name="footer" />
        </div>
      </div>

      <slot />
    </div>

    <ULink
      v-if="props.to"
      :aria-label="ariaLabel"
      v-bind="{ 'to': props.to, 'target': props.target, ...$attrs, 'data-slot': undefined }"
      :class="prefix('focus:outline-none peer')"
      raw
    >
      <span :class="prefix('absolute inset-0')" aria-hidden="true" />
    </ULink>
    <button
      v-else-if="props.onClick"
      type="button"
      :aria-label="ariaLabel"
      v-bind="{ ...$attrs, 'data-slot': undefined }"
      :class="prefix('focus:outline-none peer absolute inset-0')"
    />
  </Primitive>
</template>
