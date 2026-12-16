<script lang="ts">
import type { TabsProps } from '../Tabs.vue'

export interface ColorModeTabsProps extends Omit<TabsProps, 'items' | 'modelValue' | 'defaultValue' | 'panel' | 'keepMounted' | 'hiddenUntilFound' | 'color' | 'square'> {
  /**
   * @defaultValue 'neutral'
   */
  color?: TabsProps['color']
  /**
   * @defaultValue true
   */
  square?: TabsProps['square']
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useMounted } from '@vueuse/core'
import { useColorMode } from '#imports'
import { useComponentProps, useThemeConfig } from '../../composables/useComponentProps'
import { useForwardProps } from '../../composables/useForwardProps'
import { useLocale } from '../../composables/useLocale'
import { usePrefix } from '../../composables/usePrefix'
import UTabs from '../Tabs.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ColorModeTabsProps>(), {
  color: 'neutral',
  square: true,
  loop: undefined,
  debug: undefined
})

const props = useComponentProps('tabs', _props)

const { t } = useLocale()
const colorMode = useColorMode()
const appConfig = useThemeConfig()
const prefix = usePrefix()

const tabsProps = useForwardProps(props)

// The icons carry the control, the labels are only read by assistive technologies.
// A replacer function on `label` takes over the slot, so it decides whether they show.
const tabsUi = computed(() => {
  const label = props.ui?.label
  return { ...props.ui, label: typeof label === 'function' ? label : [prefix('sr-only'), label] }
})

// The preference is only known on the client, so the selected tab matches the server until mounted.
const mounted = useMounted()

const items = computed(() => [
  { label: t('colorMode.system'), value: 'system', icon: appConfig.ui.icons.system },
  { label: t('colorMode.light'), value: 'light', icon: appConfig.ui.icons.light },
  { label: t('colorMode.dark'), value: 'dark', icon: appConfig.ui.icons.dark }
])

const preference = computed({
  get() {
    return mounted.value ? colorMode.preference : 'system'
  },
  set(value: string | null) {
    if (value) {
      colorMode.preference = value
    }
  }
})
</script>

<template>
  <UTabs
    v-if="!colorMode?.forced"
    v-model="preference"
    v-bind="{ 'aria-label': t('colorMode.label'), ...tabsProps, ...$attrs }"
    :items="items"
    :ui="tabsUi"
    :panel="false"
  />
</template>
