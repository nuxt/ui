<script lang="ts">
import type { ConfigProviderProps, TooltipProviderProps } from 'reka-ui'
import type { VNode } from 'vue'
import type { ToasterProps } from './Toaster.vue'
import type { Locale, Messages } from '../types/locale'

export interface AppProps<T extends Messages = Messages> extends Omit<ConfigProviderProps, 'useId' | 'locale' | 'teleportTo' | 'translations'> {
  tooltip?: TooltipProviderProps
  toaster?: ToasterProps | null
  locale?: Locale<T>
  portal?: boolean | string | HTMLElement
}

export interface AppSlots {
  default?(props?: {}): VNode[]
}

export default {
  name: 'App'
}
</script>

<script setup lang="ts" generic="T extends Messages">
import { computed, toRef, useId, inject, provide } from 'vue'
import { ConfigProvider, TooltipProvider } from 'reka-ui'
import { useForwardAssignedProps } from '../composables/useForwardProps'
import { localeContextInjectionKey } from '../composables/useLocale'
import { portalTargetInjectionKey } from '../composables/usePortal'
import { buildTranslator } from '../utils/locale'
import { injectThemeContext, provideThemeContext } from '../composables/useComponentProps'
import UToaster from './Toaster.vue'
import UOverlayProvider from './OverlayProvider.vue'
import en from '../locale/en'

const props = withDefaults(defineProps<AppProps<T>>(), {
  portal: 'body'
})
defineSlots<AppSlots>()

const configProviderProps = useForwardAssignedProps(computed(() => ({ scrollBody: props.scrollBody, nonce: props.nonce })))
const tooltipProps = toRef(() => props.tooltip)
const toasterProps = toRef(() => props.toaster)

const parentLocale = inject(localeContextInjectionKey, undefined)
const locale = toRef(() => {
  const value = props.locale || parentLocale?.value
  return props.dir ? { ...(value || en), dir: props.dir } : value
})
provide(localeContextInjectionKey, locale)

// Reka UI's own text that no component prop can set.
const t = buildTranslator(computed(() => locale.value || en))
const translations = computed(() => ({ dateFieldEmpty: t('dateInput.empty') }))

const portal = toRef(() => props.portal)
provide(portalTargetInjectionKey, portal)

// The root theme context: `app.config.ui` for every component below
provideThemeContext(injectThemeContext())
</script>

<template>
  <ConfigProvider :use-id="() => (useId() as string)" :dir="props.dir || locale?.dir" :locale="locale?.code" :translations="translations" v-bind="configProviderProps">
    <TooltipProvider v-bind="tooltipProps">
      <UToaster v-if="toaster !== null" v-bind="toasterProps">
        <slot />
      </UToaster>
      <slot v-else />

      <UOverlayProvider />
    </TooltipProvider>
  </ConfigProvider>
</template>
