import { drawer } from '@ui-sdk/core/drawer'
import { Drawer as Root, DrawerTrigger as Trigger, DrawerBackdrop as Backdrop, DrawerContent as Content, DrawerHandle as Handle, DrawerTitle as Title, DrawerDescription as Description, DrawerClose as Close, DrawerOutlet as Outlet } from '@ui-sdk/vue/drawer'
import theme from '../theme/drawer'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults } from '../utils/parts'

// The close of every overlay: a ghost button with the close icon, named for screen readers unless it has a label
const closeDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: 'xs', ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('drawer.close') }) })
}

/**
 * The parts of Drawer with the classes of its theme, to arrange its DOM yourself.
 * `DrawerRoot` renders no element: it takes the variants (`inset`, `snapPoints`, `size`) and `ui`, and `side` like UI SDK's.
 * Each part is UI SDK's, with the same props, slots and events. `DrawerTitle` and `DrawerDescription` take `as`.
 * `DrawerHandle` is UI SDK's button that moves between snap points, styled as a grip: name it with `aria-label`.
 * `DrawerTrigger` and `DrawerClose` are a Button and take its props. With a `#render` slot they are bound to what you render.
 * `DrawerOutlet` has no class of ours: it makes another element follow the drawer with `keyframes`.
 */
export const {
  root: DrawerRoot,
  trigger: DrawerTrigger,
  backdrop: DrawerBackdrop,
  content: DrawerContent,
  handle: DrawerHandle,
  title: DrawerTitle,
  description: DrawerDescription,
  close: DrawerClose,
  outlet: DrawerOutlet,
  header: DrawerHeader,
  wrapper: DrawerWrapper,
  actions: DrawerActions,
  body: DrawerBody,
  footer: DrawerFooter
} = styledParts('drawer', theme, {
  root: Root,
  trigger: Trigger,
  backdrop: Backdrop,
  content: Content,
  handle: Handle,
  title: Title,
  description: Description,
  close: Close,
  outlet: Outlet
}, {
  header: 'div',
  wrapper: 'div',
  actions: 'div',
  body: 'div',
  footer: 'div'
}, {
  as: { primitive: drawer, parts: ['title', 'description'] },
  // `snapPoints` is UI SDK's list: the variant is whether one of them is a size
  variants: props => () => ({ snapPoints: Array.isArray(props.snapPoints) && props.snapPoints.some((point: unknown) => point !== 'content') }),
  buttons: {
    trigger: [UButton],
    close: [UButton, closeDefaults]
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Trigger, Backdrop, Content, Handle, Title, Description, Close, Outlet }
