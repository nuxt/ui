<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/page-feature'
import type { IconProps } from './Icon.vue'
import type { LinkProps } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type PageFeature = ComponentConfig<typeof theme, AppConfig, 'pageFeature'>

export interface PageFeatureProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any | { root?: any, title?: any }
  /**
   * The icon displayed next to the title when `orientation` is `horizontal` and above the title when `orientation` is `vertical`.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  title?: string
  description?: string
  /**
   * The orientation of the page feature.
   * @defaultValue 'horizontal'
   */
  orientation?: PageFeature['variants']['orientation']
  to?: LinkProps['to']
  target?: LinkProps['target']
  onClick?: (event: MouseEvent) => void
  class?: any
  ui?: PageFeature['slots']
}

export interface PageFeatureSlots {
  leading?(props: { ui: PageFeature['ui'] }): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  default?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { getSlotChildrenText, resolveAs } from '../utils'
import { tv } from '../utils/tv'
import ULink from './Link.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<PageFeatureProps>(), {
  orientation: 'horizontal'
})
const slots = defineSlots<PageFeatureSlots>()

const props = useComponentProps('pageFeature', _props, theme)

const { t } = useLocale()

const overrides = useComponentOverrides((ui: PageFeature['AppConfig']['ui']) => ui.pageFeature)
const prefix = usePrefix()

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs(props.as, { root: 'div', title: 'div' }))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  title: !!props.title || !!slots.title,
  to: !!props.to || !!props.onClick
}))

const ariaLabel = computed(() => {
  const slotText = slots.title && getSlotChildrenText(slots.title())
  return (slotText || props.title || t('pageFeature.link')).trim()
})
</script>

<template>
  <Primitive
    :as="as.root"
    v-bind="!props.to && !props.onClick ? $attrs : {}"
    :data-orientation="props.orientation"
    :data-slot="($attrs['data-slot'] as string | undefined) ?? 'page-feature'"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @click="props.onClick"
  >
    <div v-if="props.icon || !!slots.leading" data-slot="page-feature-leading" :class="ui.leading({ class: props.ui?.leading })">
      <slot name="leading" :ui="ui">
        <UIcon v-if="props.icon" :name="props.icon" data-slot="page-feature-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
      </slot>
    </div>

    <div data-slot="page-feature-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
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

      <slot>
        <Primitive v-if="props.title || !!slots.title" :as="as.title" data-slot="page-feature-title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </Primitive>

        <div v-if="props.description || !!slots.description" data-slot="page-feature-description" :class="ui.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>
      </slot>
    </div>
  </Primitive>
</template>
