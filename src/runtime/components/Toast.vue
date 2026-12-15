<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/toast'
import type { AvatarProps } from './Avatar.vue'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { StringOrVNode } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Toast = ComponentConfig<typeof theme, AppConfig, 'toast'>

export type { ToastActionDetails, ToastDismissDetails, ToastDismissReason, ToastPauseReason, ToastState, ToastButtonState, ToastProgressState, ToastRegionState } from '@ui-sdk/vue/toast'

export interface ToastProps {
  title?: StringOrVNode
  description?: StringOrVNode
  /**
   * What the toast is about. Sets `data-type`, and the color and icon when they aren't given. A `loading` toast stays until it's updated.
   * @defaultValue 'default'
   */
  type?: 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading'
  /**
   * How screen readers announce it: `assertive` interrupts, `polite` waits for a pause. Errors are assertive by default.
   */
  priority?: 'assertive' | 'polite'
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps
  /**
   * @defaultValue 'primary'
   */
  color?: Toast['variants']['color']
  /**
   * The orientation between the content and the actions.
   * @defaultValue 'vertical'
   */
  orientation?: Toast['variants']['orientation']
  /**
   * Display a close button to dismiss the toast.
   * Its `onClick` runs before the toast closes, and a Promise it returns keeps the toast open and the button loading until it settles.
   * `{ size: 'xs', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue true
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  /**
   * Display a list of actions:
   * - under the title and description when orientation is `vertical`
   * - next to the close button when orientation is `horizontal`
   * `{ size: 'xs' }`{lang="ts-type"}
   */
  actions?: (ButtonProps & {
    /**
     * Whether the toast closes when the action is clicked.
     * @defaultValue true
     */
    closeOnClick?: boolean
  })[]
  /**
   * The time in milliseconds before the toast automatically closes.
   *
   * Set to `0` to keep the toast open until it's manually closed.
   * @defaultValue 5000
   */
  duration?: number
  /**
   * Display a bar that runs out with the toast's timer. A toast that stays until it's closed shows none.
   * @defaultValue true
   */
  progress?: boolean
  class?: any
  ui?: Toast['slots']
}

export interface ToastSlots {
  leading?(props: { ui: Toast['ui'] }): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  actions?(props?: {}): VNode[]
  close?(props: { ui: Toast['ui'] }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, mergeProps } from 'vue'
import type { ToastActionDetails } from '@ui-sdk/vue/toast'
import { Toast as ToastRoot, ToastTitle, ToastDescription, ToastAction, ToastClose, ToastProgress } from '@ui-sdk/vue/toast'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { closeAction, closeButtonProps } from '../utils/close'
import { tv } from '../utils/tv'
import { useToastParts } from '../parts/toast'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'

// Rendered by `UToaster` for each toast in UI SDK's queue: the root is UI SDK's `Toast` part, an `li`
const _props = withDefaults(defineProps<ToastProps>(), {
  orientation: 'vertical',
  close: true,
  progress: true
})
const slots = defineSlots<ToastSlots>()

const props = useComponentProps('toast', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Toast['AppConfig']
const overrides = useComponentOverrides((ui: Toast['AppConfig']['ui']) => ui.toast)

// An action's `onClick` runs as UI SDK's `@action`, so a returned Promise keeps the toast open and the button pending
function runAction(onClick: ButtonProps['onClick'], event: Event | undefined, details: ToastActionDetails) {
  const handlers = Array.isArray(onClick) ? onClick : onClick ? [onClick] : []
  return Promise.all(handlers.map(handler => handler(event as MouseEvent, details)))
}

// The type gives a color and an icon the toast doesn't set
const TYPE_COLORS = { success: 'success', info: 'info', warning: 'warning', error: 'error' } as const
// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => props.color ?? (props.type && props.type in TYPE_COLORS ? TYPE_COLORS[props.type as keyof typeof TYPE_COLORS] : undefined))
// eslint-disable-next-line vue/no-dupe-keys
const icon = computed(() => props.icon ?? (props.type && props.type !== 'default' ? appConfig.ui.icons[props.type] : undefined))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  orientation: props.orientation,
  title: !!props.title || !!slots.title
}))

// The parts take the classes of their theme slot from here, the root also takes the Toaster's
useToastParts(ui, () => props.ui, ['close'])
</script>

<template>
  <ToastRoot :data-orientation="props.orientation" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot name="leading" :ui="ui">
      <UAvatar v-if="props.avatar" size="2xl" v-bind="props.avatar" data-slot="toast-avatar" :class="ui.avatar({ class: props.ui?.avatar })" />
      <UIcon v-else-if="icon" :name="icon" data-slot="toast-icon" :class="ui.icon({ class: [props.type === 'loading' && 'animate-spin', props.ui?.icon] })" />
    </slot>

    <div data-slot="toast-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
      <ToastTitle v-if="props.title || !!slots.title">
        <slot name="title">
          <component :is="props.title()" v-if="typeof props.title === 'function'" />
          <component :is="props.title" v-else-if="typeof props.title === 'object'" />
          <template v-else>
            {{ props.title }}
          </template>
        </slot>
      </ToastTitle>
      <ToastDescription v-if="props.description || !!slots.description">
        <slot name="description">
          <component :is="props.description()" v-if="typeof props.description === 'function'" />
          <component :is="props.description" v-else-if="typeof props.description === 'object'" />
          <template v-else>
            {{ props.description }}
          </template>
        </slot>
      </ToastDescription>

      <div v-if="props.orientation === 'vertical' && (props.actions?.length || !!slots.actions)" data-slot="toast-actions" :class="ui.actions({ class: props.ui?.actions })">
        <slot name="actions">
          <ToastAction
            v-for="({ closeOnClick, onClick, ...action }, index) in props.actions"
            :key="index"
            :dismiss="closeOnClick ?? true"
            @action="(event: Event | undefined, details: ToastActionDetails) => runAction(onClick, event, details)"
          >
            <template #render="{ props: actionProps, state: actionState }">
              <UButton size="xs" :color="color" :loading="actionState.pending" v-bind="{ ...action, ...actionProps }" @click.stop />
            </template>
            {{ action.label }}
          </ToastAction>
        </slot>
      </div>
    </div>

    <div v-if="(props.orientation === 'horizontal' && (props.actions?.length || !!slots.actions)) || props.close" data-slot="toast-actions" :class="ui.actions({ class: props.ui?.actions, orientation: 'horizontal' })">
      <template v-if="props.orientation === 'horizontal' && (props.actions?.length || !!slots.actions)">
        <slot name="actions">
          <ToastAction
            v-for="({ closeOnClick, onClick, ...action }, index) in props.actions"
            :key="index"
            :dismiss="closeOnClick ?? true"
            @action="(event: Event | undefined, details: ToastActionDetails) => runAction(onClick, event, details)"
          >
            <template #render="{ props: actionProps, state: actionState }">
              <UButton size="xs" :color="color" :loading="actionState.pending" v-bind="{ ...action, ...actionProps }" @click.stop />
            </template>
            {{ action.label }}
          </ToastAction>
        </slot>
      </template>

      <slot name="close" :ui="ui">
        <ToastClose v-if="props.close" :action="closeAction(props.close)">
          <template #render="{ props: closeProps, state: closeState }">
            <UButton
              :icon="props.closeIcon || appConfig.ui.icons.close"
              color="neutral"
              variant="ghost"
              size="xs"
              :loading="closeState.pending"
              :aria-label="t('toast.close')"
              data-slot="toast-close"
              v-bind="mergeProps(closeButtonProps(props.close), closeProps)"
              :class="ui.close({ class: props.ui?.close })"
              @click.stop
            />
          </template>
        </ToastClose>
      </slot>
    </div>

    <ToastProgress v-if="props.progress" />
  </ToastRoot>
</template>
