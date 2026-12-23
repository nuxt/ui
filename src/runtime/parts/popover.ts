import { popover } from '@ui-sdk/core/popover'
import { Popover as Root, PopoverTrigger as Trigger, PopoverContent as Content, PopoverArrow as Arrow, PopoverTitle as Title, PopoverDescription as Description, PopoverClose as Close, PopoverShortcut as Shortcut } from '@ui-sdk/vue/popover'
import theme from '../theme/popover'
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

type Parts = StyledParts<typeof theme, 'popover', {
  root: typeof Root
  trigger: typeof Trigger
  content: typeof Content
  arrow: typeof Arrow
  title: typeof Title
  description: typeof Description
  close: typeof Close
  shortcut: typeof Shortcut
}, {
  header: 'div'
  wrapper: 'div'
}, 'title' | 'description', {
  trigger: typeof UButton
  close: typeof UButton
}>

const parts: Parts = styledParts('popover', theme, {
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
  },
  primitives: [popover]
})

/**
 * The parts of Popover with the classes of its theme, to arrange its DOM yourself.
 * `Popover` renders no element and takes `ui`. Each part is UI SDK's, with the same props, slots and events.
 * `PopoverTitle` and `PopoverDescription` take `as`. `PopoverTrigger` and `PopoverClose` are a Button and take its props.
 * With a `#render` slot they are bound to what you render.
 */
export const Popover: Parts['root'] = parts.root
export const PopoverTrigger: Parts['trigger'] = parts.trigger
export const PopoverContent: Parts['content'] = parts.content
export const PopoverArrow: Parts['arrow'] = parts.arrow
export const PopoverTitle: Parts['title'] = parts.title
export const PopoverDescription: Parts['description'] = parts.description
export const PopoverClose: Parts['close'] = parts.close
export const PopoverShortcut: Parts['shortcut'] = parts.shortcut
export const PopoverHeader: Parts['header'] = parts.header
export const PopoverWrapper: Parts['wrapper'] = parts.wrapper

/** Gives the parts below the calling component the classes of the Popover theme, for a component of your own around them. */
export const usePopoverParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Content: typeof Content
  Arrow: typeof Arrow
  Title: typeof Title
  Description: typeof Description
  Close: typeof Close
  Shortcut: typeof Shortcut
} = { Root, Trigger, Content, Arrow, Title, Description, Close, Shortcut }
