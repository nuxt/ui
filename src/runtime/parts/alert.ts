import { defineComponent, h, mergeProps } from 'vue'
import theme from '../theme/alert'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UIcon from '../components/Icon.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

// The close button of `UAlert`: a neutral ghost button with the close icon and a translated label
const Close = defineComponent({
  name: 'AlertCloseButton',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { t } = useLocale()
    const appConfig = useThemeConfig()

    return () => h(UButton, mergeProps({ 'icon': appConfig.ui.icons.close, 'color': 'neutral', 'variant': 'ghost', 'size': 'xs', 'aria-label': t('alert.close') }, attrs), slots)
  }
}) as unknown as typeof UButton

type Parts = StyledParts<typeof theme, 'alert', {}, {
  root: 'div'
  icon: typeof UIcon
  avatar: typeof UAvatar
  wrapper: 'div'
  title: 'div'
  description: 'div'
  actions: 'div'
  close: typeof UButton
}, 'root'>

const parts: Parts = styledParts('alert', theme, {}, {
  root: 'div',
  icon: UIcon,
  avatar: UAvatar,
  wrapper: 'div',
  title: 'div',
  description: 'div',
  actions: 'div',
  close: Close
}, {
  // `UAlert` stacks its content unless told otherwise
  variants: (_, resolved) => () => ({ orientation: resolved.orientation ?? 'vertical' }),
  as: { parts: ['root'] }
})

/**
 * The parts of Alert with the classes of its theme, to arrange its DOM yourself.
 * `Alert` takes the variants (`color`, `variant`, `orientation`, `title`), `ui`, `class` and `as`.
 * `title` styles the description for an alert with a title, `UAlert` sets it from its content.
 * `AlertIcon` is a `UIcon` and `AlertAvatar` a `UAvatar`. `AlertClose` is a `UButton` with the close icon
 * and label of `UAlert`: it takes the props of a button, listen to its `@click` to hide the alert.
 */
export const Alert: Parts['root'] = parts.root
export const AlertIcon: Parts['icon'] = parts.icon
export const AlertAvatar: Parts['avatar'] = parts.avatar
export const AlertWrapper: Parts['wrapper'] = parts.wrapper
export const AlertTitle: Parts['title'] = parts.title
export const AlertDescription: Parts['description'] = parts.description
export const AlertActions: Parts['actions'] = parts.actions
export const AlertClose: Parts['close'] = parts.close

/** Gives the parts below the calling component the classes of the Alert theme, for a component of your own around them. */
export const useAlertParts: Parts['use'] = parts.use
