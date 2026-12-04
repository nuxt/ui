import { Toast as Root, ToastTitle as Title, ToastDescription as Description, ToastAction as Action, ToastClose as Close, ToastRegion as Region } from '@ui-sdk/vue/toast'
import theme from '../theme/toast'
import toasterTheme from '../theme/toaster'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UIcon from '../components/Icon.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults } from '../utils/parts'

// A small button, pending while the Promise of its action runs
const actionDefaults: ButtonDefaults = () => state => ({ size: 'xs', loading: state.pending })

// The close of every overlay: a ghost button with the close icon, named for screen readers unless it has a label
const closeDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: 'xs', ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('toast.close') }) })
}

// The region, and the place of each toast in its stack, come from the Toaster theme
const toaster = styledParts('toaster', toasterTheme, { root: [Region, 'region'], toast: [Root, 'base'] })

/** The region the toasts stack in, with the classes of the Toaster theme. It takes `side`, `ui` and `class`. */
export const ToasterRoot = toaster.root

/**
 * The parts of Toast with the classes of its theme, to arrange its DOM yourself.
 * `ToastRoot` goes inside `ToasterRoot`, which places it in the stack. It takes the variants (`color`,
 * `orientation`, `title`), `ui` and `class`. Each part is UI SDK's, with the same props, slots and events.
 * `ToastAction` and `ToastClose` are a Button and take its props. With a `#render` slot they are bound to what you render.
 */
export const {
  root: ToastRoot,
  title: ToastTitle,
  description: ToastDescription,
  action: ToastAction,
  close: ToastClose,
  wrapper: ToastWrapper,
  icon: ToastIcon,
  avatar: ToastAvatar,
  actions: ToastActions
} = styledParts('toast', theme, {
  root: toaster.toast,
  title: Title,
  description: Description,
  action: Action,
  close: Close
}, {
  wrapper: 'div',
  icon: UIcon,
  avatar: UAvatar,
  actions: 'div'
}, {
  buttons: {
    action: [UButton, actionDefaults],
    close: [UButton, closeDefaults]
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Region, Root, Title, Description, Action, Close }
