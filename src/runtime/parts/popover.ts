import { popover } from '@ui-sdk/core/popover'
import { Popover as Root, PopoverTrigger as Trigger, PopoverContent as Content, PopoverArrow as Arrow, PopoverTitle as Title, PopoverDescription as Description, PopoverClose as Close, PopoverShortcut as Shortcut } from '@ui-sdk/vue/popover'
import theme from '../theme/popover'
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
 * The parts of Popover with the classes of its theme, to arrange its DOM yourself.
 * `PopoverRoot` renders no element and takes `ui`. Each part is UI SDK's, with the same props, slots and events.
 * `PopoverTitle` and `PopoverDescription` take `as`. `PopoverTrigger` and `PopoverClose` are a Button and take its props.
 * With a `#render` slot they are bound to what you render.
 */
export const {
  root: PopoverRoot,
  trigger: PopoverTrigger,
  content: PopoverContent,
  arrow: PopoverArrow,
  title: PopoverTitle,
  description: PopoverDescription,
  close: PopoverClose,
  shortcut: PopoverShortcut,
  header: PopoverHeader,
  wrapper: PopoverWrapper
} = styledParts('popover', theme, {
  root: Root,
  trigger: Trigger,
  content: Content,
  arrow: Arrow,
  title: Title,
  description: Description,
  close: Close,
  shortcut: Shortcut
}, {
  header: 'div',
  wrapper: 'div'
}, {
  as: { primitive: popover, parts: ['title', 'description'] },
  buttons: {
    trigger: [UButton],
    close: [UButton, closeDefaults]
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Trigger, Content, Arrow, Title, Description, Close, Shortcut }
