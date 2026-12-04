import { dialog } from '@ui-sdk/core/dialog'
import { Dialog as Root, DialogTrigger as Trigger, DialogBackdrop as Backdrop, DialogContent as Content, DialogTitle as Title, DialogDescription as Description, DialogClose as Close } from '@ui-sdk/vue/dialog'
import theme from '../theme/dialog'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults } from '../utils/parts'

// The close of every overlay: a ghost button with the close icon, named for screen readers unless it has a label
const closeDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: 'xs', ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('dialog.close') }) })
}

/**
 * The parts of Dialog with the classes of its theme, to arrange its DOM yourself.
 * `DialogRoot` renders no element: it takes the variants (`size`, `fullscreen`, `transition`, `inline`) and `ui`.
 * Each part is UI SDK's, with the same props, slots and events. `DialogTitle` and `DialogDescription` take `as`.
 * `DialogTrigger` and `DialogClose` are a Button and take its props. With a `#render` slot they are bound to what you render.
 */
export const {
  root: DialogRoot,
  trigger: DialogTrigger,
  backdrop: DialogBackdrop,
  content: DialogContent,
  title: DialogTitle,
  description: DialogDescription,
  close: DialogClose,
  header: DialogHeader,
  wrapper: DialogWrapper,
  actions: DialogActions,
  body: DialogBody,
  footer: DialogFooter
} = styledParts('dialog', theme, {
  root: Root,
  trigger: Trigger,
  backdrop: Backdrop,
  content: Content,
  title: Title,
  description: Description,
  close: Close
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
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Trigger, Backdrop, Content, Title, Description, Close }
