<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/card'
import type { IconProps } from '../Icon.vue'
import type { LinkProps } from '../Link.vue'
import type { ComponentConfig } from '../../types/tv'

type ProseCard = ComponentConfig<typeof theme, AppConfig, 'card', 'ui.prose'>

export interface ProseCardProps {
  to?: LinkProps['to']
  target?: LinkProps['target']
  icon?: IconProps['name']
  title?: string
  description?: string
  /**
   * @defaultValue 'primary'
   */
  color?: ProseCard['variants']['color']
  class?: any
  ui?: ProseCard['slots']
}

export interface ProseCardSlots {
  default(props?: {}): VNode[]
  title(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { useLocale } from '../../composables/useLocale'
import { isUnsafeLink, omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import ULink from '../Link.vue'
import UIcon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseCardProps>()
const slots = defineSlots<ProseCardSlots>()

const props = useComponentProps('prose.card', _props, theme)

const { t } = useLocale()

const appConfig = useThemeConfig() as ProseCard['AppConfig']
const overrides = useComponentOverrides((ui: ProseCard['AppConfig']['ui']) => ui.prose?.card)

// eslint-disable-next-line vue/no-dupe-keys
const to = computed(() => isUnsafeLink(props.to) ? undefined : props.to)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  to: !!to.value,
  title: !!props.title
}))

// eslint-disable-next-line vue/no-dupe-keys
const target = computed(() => props.target || (!!to.value && typeof to.value === 'string' && to.value.startsWith('http') ? '_blank' : undefined))

const ariaLabel = computed(() => (props.title || t('prose.card.link')).trim())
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

    <UIcon v-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />
    <UIcon v-if="!!to && target === '_blank'" :name="appConfig.ui.icons.external" :class="ui.externalIcon({ class: props.ui?.externalIcon })" />

    <p v-if="props.title || !!slots.title" :class="ui.title({ class: props.ui?.title })">
      <slot name="title" mdc-unwrap="p">
        {{ props.title }}
      </slot>
    </p>

    <div v-if="!!slots.default" :class="ui.description({ class: props.ui?.description })">
      <slot>
        {{ props.description }}
      </slot>
    </div>
  </div>
</template>
