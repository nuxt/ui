<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/toaster'
import type { ComponentConfig } from '../types/tv'
import type { ToastPosition } from '../composables/useToast'

type Toaster = ComponentConfig<typeof theme, AppConfig, 'toaster'>

export interface ToasterProps {
  /**
   * Where toasts without a `position` of their own show. `start` and `end` follow the writing direction.
   * @defaultValue 'bottom-end'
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
   * How long toasts show, in milliseconds, unless they set their own `duration`. `0` keeps them until closed.
   * @defaultValue 5000
   */
  duration?: number
  /**
   * Display a bar that runs out with the timer on toasts that don't set their own `progress`.
   * @defaultValue true
   */
  progress?: boolean
  /**
   * The key that moves focus into the toasts and back. `null` turns it off.
   * @defaultValue 'F6'
   */
  shortcut?: string | null
  /**
   * Pause the timers while the pointer rests on the toasts. Focus in them always does.
   * @defaultValue true
   */
  pauseOnHover?: boolean
  /**
   * Pause the timers while the window is inactive, like when another app has focus. A hidden page always does.
   * @defaultValue true
   */
  pauseOnWindowBlur?: boolean
  /**
   * The label of the region for screen readers. It names the `shortcut`, if any.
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
import { computed, watchEffect } from 'vue'
import { ToastRegion } from '@ui-sdk/vue/toast'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { useToastStore } from '../composables/useToast'
import { omit } from '../utils'
import { tv } from '../utils/tv'
import UToast from './Toast.vue'

const _props = withDefaults(defineProps<ToasterProps>(), {
  position: 'bottom-end',
  expand: false,
  max: 3,
  progress: true,
  pauseOnHover: true,
  pauseOnWindowBlur: true
})
defineSlots<ToasterSlots>()

// The root is a fragment (the slot and the region), attributes go to the region
defineOptions({ inheritAttrs: false })

const props = useComponentProps('toaster', _props, theme)

const { t } = useLocale()

// The toasts of the page, which `useToast` adds to
const { toasters, defaults } = useToastStore()

watchEffect(() => {
  defaults.duration = props.duration
  defaults.position = props.position
})
// The label names the key that reaches the toasts, and none when it's off
const regionLabel = computed(() => props.label ?? (props.shortcut === null ? t('toaster.region') : t('toaster.viewport', { hotkey: props.shortcut ?? 'F6' })))

const overrides = useComponentOverrides((ui: Toaster['AppConfig']['ui']) => ui.toaster)

// One region per position in use: toasts without a position show at the Toaster's
const regions = computed(() => [...toasters.entries()].map(([key, toaster]) => {
  const position = key === 'default' ? props.position : key
  // UI SDK splits the position in a side and an alignment that follows the writing direction
  const side = position.startsWith('top') ? 'top' as const : 'bottom' as const
  const align = position.endsWith('start') ? 'start' as const : position.endsWith('center') ? 'center' as const : 'end' as const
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
    :shortcut="props.shortcut"
    :pause-on-hover="props.pauseOnHover"
    :pause-on-window-blur="props.pauseOnWindowBlur"
    :aria-label="regionLabel"
    v-bind="$attrs"
    :class="styles.region({ class: [props.ui?.region, props.class] })"
  >
    <template #default="{ toast }">
      <UToast
        v-bind="omit(toast.data as Record<string, any>, ['onClick', 'data'])"
        :title="toast.title"
        :description="toast.description"
        :progress="(toast.data as { progress?: boolean } | undefined)?.progress ?? props.progress"
        :class="styles.toast({ class: props.ui?.toast })"
        @click="(toast.data as any)?.onClick?.({ ...(toast.data as object), id: toast.id, title: toast.title, description: toast.description })"
      />
    </template>
  </ToastRegion>
</template>
