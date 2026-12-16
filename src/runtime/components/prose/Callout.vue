<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/callout'
import type { IconProps } from '../Icon.vue'
import type { LinkProps } from '../Link.vue'
import type { ComponentConfig } from '../../types/tv'

type ProseCallout = ComponentConfig<typeof theme, AppConfig, 'callout', 'ui.prose'>

export interface ProseCalloutProps {
  to?: LinkProps['to']
  target?: LinkProps['target']
  icon?: IconProps['name']
  /**
   * @defaultValue 'neutral'
   */
  color?: ProseCallout['variants']['color']
  class?: any
  ui?: ProseCallout['slots']
}

export interface ProseCalloutSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { getSlotChildrenText, isUnsafeLink, omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import ULink from '../Link.vue'
import UIcon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseCalloutProps>()

const slots = defineSlots<ProseCalloutSlots>()

const props = useComponentProps('prose.callout', _props, theme)

const appConfig = useThemeConfig() as ProseCallout['AppConfig']
const overrides = useComponentOverrides((ui: ProseCallout['AppConfig']['ui']) => ui.prose?.callout)

// eslint-disable-next-line vue/no-dupe-keys
const to = computed(() => isUnsafeLink(props.to) ? undefined : props.to)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  to: !!to.value
}))

// eslint-disable-next-line vue/no-dupe-keys
const target = computed(() => props.target || (!!to.value && typeof to.value === 'string' && to.value.startsWith('http') ? '_blank' : undefined))

// The link covers the callout and holds no text of its own, it takes its name from the content
const ariaLabel = computed(() => (slots.default && getSlotChildrenText(slots.default()).trim()) || undefined)
</script>

<template>
  <div v-bind="!to ? omitObjectAttrs($attrs) : {}" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <ULink
      v-if="to"
      :aria-label="ariaLabel"
      v-bind="{ to, target, ...omitObjectAttrs($attrs) }"
      class="focus:outline-none"
      raw
    >
      <span class="absolute inset-0" aria-hidden="true" />
    </ULink>

    <UIcon v-if="props.icon" :name="props.icon" data-slot="prose-callout-icon" :class="ui.icon({ class: props.ui?.icon })" />
    <UIcon v-if="!!to && target === '_blank'" :name="appConfig.ui.icons.external" data-slot="prose-callout-external-icon" :class="ui.externalIcon({ class: props.ui?.externalIcon })" />

    <slot mdc-unwrap="p" />
  </div>
</template>
