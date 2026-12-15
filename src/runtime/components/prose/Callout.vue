<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/prose/callout'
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
import { useAppConfig } from '#imports'
import { useComponentProps } from '../../composables/useComponentProps'
import { isUnsafeLink, omitUnsafeKeys } from '../../utils'
import { tv } from '../../utils/tv'
import ULink from '../Link.vue'
import UIcon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseCalloutProps>()

defineSlots<ProseCalloutSlots>()

const props = useComponentProps('prose.callout', _props)

const appConfig = useAppConfig() as ProseCallout['AppConfig']

// eslint-disable-next-line vue/no-dupe-keys
const to = computed(() => isUnsafeLink(props.to) ? undefined : props.to)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.prose?.callout || {}) })({
  color: props.color,
  to: !!to.value
}))

// eslint-disable-next-line vue/no-dupe-keys
const target = computed(() => props.target || (!!to.value && typeof to.value === 'string' && to.value.startsWith('http') ? '_blank' : undefined))
</script>

<template>
  <div v-bind="!to ? omitUnsafeKeys($attrs) : {}" :class="ui.base({ class: [props.ui?.base, props.class] })">
    <ULink
      v-if="to"
      v-bind="{ to, target, ...omitUnsafeKeys($attrs) }"
      class="focus:outline-none"
      raw
    >
      <span class="absolute inset-0" aria-hidden="true" />
    </ULink>

    <UIcon v-if="props.icon" :name="props.icon" data-slot="icon" :class="ui.icon({ class: props.ui?.icon })" />
    <UIcon v-if="!!to && target === '_blank'" :name="appConfig.ui.icons.external" data-slot="externalIcon" :class="ui.externalIcon({ class: props.ui?.externalIcon })" />

    <slot mdc-unwrap="p" />
  </div>
</template>
