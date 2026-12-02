<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/toaster'
import type { ComponentConfig } from '../types/tv'

type Toaster = ComponentConfig<typeof theme, AppConfig, 'toaster'>

export interface ToasterProps {
  /**
   * The position on the screen to display the toasts. `left` and `right` follow the writing direction.
   * @defaultValue 'bottom-right'
   */
  position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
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

// UI SDK splits the position in a side and an alignment that follows the writing direction
const side = computed(() => props.position.startsWith('top') ? 'top' : 'bottom')
const align = computed(() => props.position.endsWith('left') ? 'start' : props.position.endsWith('center') ? 'center' : 'end')

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({ side: side.value }))
</script>

<template>
  <slot />

  <ToastRegion
    :side="side"
    :align="align"
    :max-visible="props.max"
    :expanded="props.expand"
    :pending-announcement="t('button.pending')"
    :aria-label="props.label ?? t('toaster.viewport', { hotkey: 'F6' })"
    v-bind="$attrs"
    :class="ui.region({ class: [props.ui?.region, props.class] })"
  >
    <template #default="{ toast }">
      <UToast
        data-slot="toaster-base"
        v-bind="omit(toast.data as Record<string, any>, ['onClick'])"
        :title="toast.title"
        :description="toast.description"
        :class="ui.base({ class: props.ui?.base })"
        @click="(toast.data as any)?.onClick?.({ ...(toast.data as object), id: toast.id, title: toast.title, description: toast.description })"
      />
    </template>
  </ToastRegion>
</template>
