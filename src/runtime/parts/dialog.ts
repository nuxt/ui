import { dialog } from '@ui-sdk/core/dialog'
import { Dialog as Root, DialogTrigger as Trigger, DialogBackdrop as Backdrop, DialogViewport as Viewport, DialogContent as Content, DialogTitle as Title, DialogDescription as Description, DialogClose as Close, DialogShortcut as Shortcut } from '@ui-sdk/vue/dialog'
import theme from '../theme/dialog'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The close of every overlay: a ghost button with the close icon, named for screen readers unless it has a label
const closeDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: 'xs', ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('dialog.close') }) })
}

type Parts = StyledParts<typeof theme, 'dialog', {
  root: typeof Root
  trigger: typeof Trigger
  backdrop: typeof Backdrop
  viewport: typeof Viewport
  content: typeof Content
  title: typeof Title
  description: typeof Description
  close: typeof Close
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

const parts: Parts = styledParts('dialog', theme, {
  root: Root,
  trigger: Trigger,
  backdrop: Backdrop,
  viewport: Viewport,
  content: Content,
  title: Title,
  description: Description,
  close: Close,
  shortcut: Shortcut
}, {
  header: 'div',
  wrapper: 'div',
  actions: 'div',
  body: 'div',
  footer: 'div'
}, {
  as: { primitive: dialog, parts: ['title', 'description'] },
  buttons: {
    // The close of every overlay: a ghost button with the close icon, named for screen readers unless it has content
    trigger: [UButton],
    close: [UButton, closeDefaults]
  },
  primitives: [dialog]
})

/**
 * The parts of Dialog with the classes of its theme, to arrange its DOM yourself.
 * `Dialog` renders no element: it takes the variants (`size`, `fullscreen`, `transition`, `inline`) and `ui`.
 * Each part is UI SDK's, with the same props, slots and events. `DialogTitle` and `DialogDescription` take `as`.
 * `DialogTrigger` and `DialogClose` are a Button and take its props. With a `#render` slot they are bound to what you render.
 */
export const Dialog: Parts['root'] = parts.root
export const DialogTrigger: Parts['trigger'] = parts.trigger
export const DialogBackdrop: Parts['backdrop'] = parts.backdrop
export const DialogViewport: Parts['viewport'] = parts.viewport
export const DialogContent: Parts['content'] = parts.content
export const DialogTitle: Parts['title'] = parts.title
export const DialogDescription: Parts['description'] = parts.description
export const DialogClose: Parts['close'] = parts.close
export const DialogHeader: Parts['header'] = parts.header
export const DialogWrapper: Parts['wrapper'] = parts.wrapper
export const DialogActions: Parts['actions'] = parts.actions
export const DialogBody: Parts['body'] = parts.body
export const DialogFooter: Parts['footer'] = parts.footer
export const DialogShortcut: Parts['shortcut'] = parts.shortcut

/** Gives the parts below the calling component the classes of the Dialog theme, for a component of your own around them. */
export const useDialogParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Backdrop: typeof Backdrop
  Viewport: typeof Viewport
  Content: typeof Content
  Title: typeof Title
  Description: typeof Description
  Close: typeof Close
  Shortcut: typeof Shortcut
} = { Root, Trigger, Backdrop, Viewport, Content, Title, Description, Close, Shortcut }
