import { Tooltip as Root, TooltipTrigger as Trigger, TooltipContent as Content, TooltipArrow as Arrow, TooltipShortcut as Shortcut } from '@ui-sdk/vue/tooltip'
import theme from '../theme/tooltip'
import { styledParts } from '../utils/parts'

/**
 * The parts of Tooltip with the classes of its theme, to arrange its DOM yourself.
 * `TooltipRoot` renders no element and takes `ui`. Each part is UI SDK's, with the same props, slots and events.
 */
export const {
  root: TooltipRoot,
  trigger: TooltipTrigger,
  content: TooltipContent,
  arrow: TooltipArrow,
  shortcut: TooltipShortcut,
  text: TooltipText,
  kbds: TooltipKbds
} = styledParts('tooltip', theme, {
  root: Root,
  trigger: Trigger,
  content: Content,
  arrow: Arrow,
  shortcut: Shortcut
}, {
  text: 'span',
  kbds: 'span'
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Trigger, Content, Arrow, Shortcut }
