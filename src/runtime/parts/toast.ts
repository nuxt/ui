import type { Component } from 'vue'
import { defineComponent, h } from 'vue'
import { toastRegion } from '@ui-sdk/core/toast'
import { Toast as Root, ToastTitle as Title, ToastDescription as Description, ToastAction as Action, ToastClose as Close, ToastProgress as Progress, ToastRegion as Region } from '@ui-sdk/vue/toast'
import theme from '../theme/toast'
import toasterTheme from '../theme/toaster'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UIcon from '../components/Icon.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { useToastStore } from '../composables/useToast'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// A small button, pending while the Promise of its action runs
const actionDefaults: ButtonDefaults = () => state => ({ size: 'xs', loading: state.pending })

// The close of every overlay: a ghost button with the close icon, named for screen readers unless it has a label
const closeDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: 'xs', ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('toast.close') }) })
}

// The region, and the place of each toast in its stack, come from the Toaster theme
type ToasterParts = StyledParts<typeof toasterTheme, 'toaster', {
  root: [typeof Region, 'region']
  toast: [typeof Root, 'toast']
}, {}>

const toaster: ToasterParts = styledParts('toaster', toasterTheme, { root: [Region, 'region'], toast: [Root, 'toast'] })

/**
 * The region the toasts stack in, with the classes of the Toaster theme. It takes `side`, `ui` and `class`.
 * Without a `toaster`, it shows the toasts `useToast` adds without a position.
 */
export const ToastRegion: ToasterParts['root'] = defineComponent({
  name: 'ToastRegion',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { toaster: toasterOf } = useToastStore()
    return () => h(toaster.root as Component, { toaster: toasterOf(), ...attrs }, slots)
  }
}) as unknown as ToasterParts['root']

type Parts = StyledParts<typeof theme, 'toast', {
  root: ToasterParts['toast']
  title: typeof Title
  description: typeof Description
  action: typeof Action
  close: typeof Close
  progress: typeof Progress
}, {
  wrapper: 'div'
  icon: typeof UIcon
  avatar: typeof UAvatar
  actions: 'div'
}, never, {
  action: typeof UButton
  close: typeof UButton
}>

const parts: Parts = styledParts('toast', theme, {
  root: toaster.toast,
  title: Title,
  description: Description,
  action: Action,
  close: Close,
  progress: Progress
}, {
  wrapper: 'div',
  icon: UIcon,
  avatar: UAvatar,
  actions: 'div'
}, {
  buttons: {
    action: [UButton, actionDefaults],
    close: [UButton, closeDefaults]
  },
  // The toast's own element also takes the Toaster's classes, so it binds them itself
  primitives: [toastRegion],
  bound: ['root']
})

/**
 * The parts of Toast with the classes of its theme, to arrange its DOM yourself.
 * `Toast` goes inside `ToastRegion`, which places it in the stack. It takes the variants (`color`,
 * `orientation`, `title`), `ui` and `class`. Each part is UI SDK's, with the same props, slots and events.
 * `ToastAction` and `ToastClose` are a Button and take its props. With a `#render` slot they are bound to what you render.
 */
export const Toast: Parts['root'] = parts.root
export const ToastTitle: Parts['title'] = parts.title
export const ToastDescription: Parts['description'] = parts.description
export const ToastAction: Parts['action'] = parts.action
export const ToastClose: Parts['close'] = parts.close
export const ToastProgress: Parts['progress'] = parts.progress
export const ToastWrapper: Parts['wrapper'] = parts.wrapper
export const ToastIcon: Parts['icon'] = parts.icon
export const ToastAvatar: Parts['avatar'] = parts.avatar
export const ToastActions: Parts['actions'] = parts.actions

/** Gives the parts below the calling component the classes of the Toast theme, for a component of your own around them. */
export const useToastParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Region: typeof Region
  Root: typeof Root
  Title: typeof Title
  Description: typeof Description
  Action: typeof Action
  Close: typeof Close
  Progress: typeof Progress
} = { Region, Root, Title, Description, Action, Close, Progress }
