import { drawer } from '@ui-sdk/core/drawer'
import { Drawer as Root, DrawerTrigger as Trigger, DrawerBackdrop as Backdrop, DrawerContent as Content, DrawerHandle as Handle, DrawerTitle as Title, DrawerDescription as Description, DrawerClose as Close, DrawerOutlet as Outlet, DrawerShortcut as Shortcut } from '@ui-sdk/vue/drawer'
import theme from '../theme/drawer'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The close of every overlay: a ghost button with the close icon, named for screen readers unless it has a label
const closeDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: 'xs', ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('drawer.close') }) })
}

type Parts = StyledParts<typeof theme, 'drawer', {
  root: typeof Root
  trigger: typeof Trigger
  backdrop: typeof Backdrop
  content: typeof Content
  handle: typeof Handle
  title: typeof Title
  description: typeof Description
  close: typeof Close
  outlet: typeof Outlet
  shortcut: typeof Shortcut
}, {
  header: 'div'
  wrapper: 'div'
  actions: 'div'
  body: 'div'
  footer: 'div'
}, 'title' | 'description', {
  trigger: typeof UButton
  close: typeof UButton
}>

const parts: Parts = styledParts('drawer', theme, {
  root: Root,
  trigger: Trigger,
  backdrop: Backdrop,
  content: Content,
  handle: Handle,
  title: Title,
  description: Description,
  close: Close,
  outlet: Outlet,
  shortcut: Shortcut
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
  },
  primitives: [drawer]
})

/**
 * The parts of Drawer with the classes of its theme, to arrange its DOM yourself.
 * `Drawer` renders no element: it takes the variants (`inset`, `snapPoints`, `size`) and `ui`, and `side` like UI SDK's.
 * Each part is UI SDK's, with the same props, slots and events. `DrawerTitle` and `DrawerDescription` take `as`.
 * `DrawerHandle` is UI SDK's button that moves between snap points, styled as a grip: name it with `aria-label`.
 * `DrawerTrigger` and `DrawerClose` are a Button and take its props. With a `#render` slot they are bound to what you render.
 * `DrawerOutlet` has no class of ours: it makes another element follow the drawer with `keyframes`.
 */
export const Drawer: Parts['root'] = parts.root
export const DrawerTrigger: Parts['trigger'] = parts.trigger
export const DrawerBackdrop: Parts['backdrop'] = parts.backdrop
export const DrawerContent: Parts['content'] = parts.content
export const DrawerHandle: Parts['handle'] = parts.handle
export const DrawerTitle: Parts['title'] = parts.title
export const DrawerDescription: Parts['description'] = parts.description
export const DrawerClose: Parts['close'] = parts.close
export const DrawerOutlet: Parts['outlet'] = parts.outlet
export const DrawerHeader: Parts['header'] = parts.header
export const DrawerWrapper: Parts['wrapper'] = parts.wrapper
export const DrawerActions: Parts['actions'] = parts.actions
export const DrawerBody: Parts['body'] = parts.body
export const DrawerFooter: Parts['footer'] = parts.footer
export const DrawerShortcut: Parts['shortcut'] = parts.shortcut

/** Gives the parts below the calling component the classes of the Drawer theme, for a component of your own around them. */
export const useDrawerParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Backdrop: typeof Backdrop
  Content: typeof Content
  Handle: typeof Handle
  Title: typeof Title
  Description: typeof Description
  Close: typeof Close
  Outlet: typeof Outlet
  Shortcut: typeof Shortcut
} = { Root, Trigger, Backdrop, Content, Handle, Title, Description, Close, Outlet, Shortcut }

/** The physics presets of a sheet, `ios` is the default. Start a `physics` of your own from one. */
export { sheetPhysics } from '@ui-sdk/vue/drawer'
/** Whether `presentation="auto"` shows a sheet now, to make a Drawer `side` follow the popups that use it. */
export { matchesSheet } from '@ui-sdk/core'
