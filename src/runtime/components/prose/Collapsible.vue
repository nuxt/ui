<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/prose/collapsible'
import type { IconProps } from '../Icon.vue'
import type { CollapsibleProps } from '../Collapsible.vue'
import type { ComponentConfig } from '../../types/tv'

type ProseCollapsible = ComponentConfig<typeof theme, AppConfig, 'collapsible', 'ui.prose'>

export interface ProseCollapsibleProps {
  /**
   * The icon displayed to toggle the collapsible.
   * @defaultValue appConfig.ui.icons.chevronDown
   */
  icon?: IconProps['name']
  /**
   * The name displayed in the trigger label.
   * @defaultValue t('prose.collapsible.name')
   */
  name?: string
  /**
   * The text displayed when the collapsible is open.
   * @defaultValue t('prose.collapsible.openText')
   */
  openText?: string
  /**
   * The text displayed when the collapsible is closed.
   * @defaultValue t('prose.collapsible.closeText')
   */
  closeText?: string
  class?: any
  ui?: ProseCollapsible['slots'] & CollapsibleProps['ui']
}

export interface ProseCollapsibleSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppConfig } from '#imports'
import { useComponentProps } from '../../composables/useComponentProps'
import { useLocale } from '../../composables/useLocale'
import { transformUI, omitUnsafeKeys } from '../../utils'
import { tv } from '../../utils/tv'
import UCollapsible from '../Collapsible.vue'
import UIcon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseCollapsibleProps>()

defineSlots<ProseCollapsibleSlots>()

const props = useComponentProps('prose.collapsible', _props)

const { t } = useLocale()
const appConfig = useAppConfig() as ProseCollapsible['AppConfig']

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.prose?.collapsible || {}) })())
</script>

<template>
  <UCollapsible :unmount-on-hide="false" :class="props.class" :ui="transformUI(ui, props.ui)" v-bind="omitUnsafeKeys($attrs)">
    <template #default="{ open }">
      <button :class="ui.trigger({ class: props.ui?.trigger })">
        <UIcon :name="props.icon || appConfig.ui.icons.chevronDown" :class="ui.triggerIcon({ class: props.ui?.triggerIcon })" />

        <span :class="ui.triggerLabel({ class: props.ui?.triggerLabel })">
          {{ t('prose.collapsible.label', { text: open ? (props.closeText || t('prose.collapsible.closeText')) : (props.openText || t('prose.collapsible.openText')), name: props.name || t('prose.collapsible.name') }) }}
        </span>
      </button>
    </template>

    <template #content>
      <slot />
    </template>
  </UCollapsible>
</template>
