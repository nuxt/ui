<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/toaster'
import type { ComponentConfig } from '../types/tv'
import type { ToastPosition } from '../composables/useToast'

type Toaster = ComponentConfig<typeof theme, AppConfig, 'toaster'>

export interface ToasterProps {
  /**
   * Where toasts without a `position` of their own show. `left` and `right` follow the writing direction.
   * @defaultValue 'bottom-right'
   */
  position?: ToastPosition
  /**
   * Keep the stack expanded. Otherwise it expands while the pointer or focus is in it.
   * @defaultValue false
   */
  expand?: boolean
  /**
   * How many toasts show at once. The others wait, with their timers stopped, until there is room.
   * @defaultValue 3
   */
  max?: number
  /**
   * The label of the region for screen readers.
   * @defaultValue t('toaster.viewport', { hotkey: 'F6' })
   */
  label?: string
  class?: any
  ui?: Toaster['slots']
}

export interface ToasterSlots {
  default?(props?: {}): VNode[]
}

export default {
  name: 'Toaster'
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { ToastRegion } from '@ui-sdk/vue/toast'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { toasters } from '../composables/useToast'
import { omit } from '../utils'
import { tv } from '../utils/tv'
import UToast from './Toast.vue'

const _props = withDefaults(defineProps<ToasterProps>(), {
  position: 'bottom-right',
  expand: false,
  max: 3
})
defineSlots<ToasterSlots>()

// The root is a fragment (the slot and the region), attributes go to the region
defineOptions({ inheritAttrs: false })

const props = useComponentProps('toaster', _props, theme)

const { t } = useLocale()
const overrides = useComponentOverrides((ui: Toaster['AppConfig']['ui']) => ui.toaster)

// One region per position in use: toasts without a position show at the Toaster's
const regions = computed(() => [...toasters.entries()].map(([key, toaster]) => {
  const position = key === 'default' ? props.position : key
  // UI SDK splits the position in a side and an alignment that follows the writing direction
  const side = position.startsWith('top') ? 'top' as const : 'bottom' as const
  const align = position.endsWith('left') ? 'start' as const : position.endsWith('center') ? 'center' as const : 'end' as const
  return { key, toaster, side, align, styles: tv(theme, overrides.value)({ side }) }
}))
</script>

<template>
  <slot />

  <ToastRegion
    v-for="{ key, toaster, side, align, styles } in regions"
    :key="key"
    :toaster="toaster"
    :side="side"
    :align="align"
    :max-visible="props.max"
    :expanded="props.expand"
    :pending-announcement="t('button.pending')"
    :aria-label="props.label ?? t('toaster.viewport', { hotkey: 'F6' })"
    v-bind="$attrs"
    :class="styles.region({ class: [props.ui?.region, props.class] })"
  >
    <template #default="{ toast }">
      <UToast
        v-bind="omit(toast.data as Record<string, any>, ['onClick'])"
        :title="toast.title"
        :description="toast.description"
        :class="styles.base({ class: props.ui?.base })"
        @click="(toast.data as any)?.onClick?.({ ...(toast.data as object), id: toast.id, title: toast.title, description: toast.description })"
      />
    </template>
  </ToastRegion>
</template>
