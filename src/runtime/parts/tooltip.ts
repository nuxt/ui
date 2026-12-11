import { tooltip } from '@ui-sdk/core/tooltip'
import { Tooltip as Root, TooltipTrigger as Trigger, TooltipContent as Content, TooltipArrow as Arrow, TooltipShortcut as Shortcut } from '@ui-sdk/vue/tooltip'
import theme from '../theme/tooltip'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'tooltip', {
  root: typeof Root
  trigger: typeof Trigger
  content: typeof Content
  arrow: typeof Arrow
  shortcut: typeof Shortcut
}, {
  text: 'span'
  kbds: 'span'
}>

const parts: Parts = styledParts('tooltip', theme, {
  root: Root,
  trigger: Trigger,
  content: Content,
  arrow: Arrow,
  shortcut: Shortcut
}, {
  text: 'span',
  kbds: 'span'
}, {
  primitives: [tooltip]
})

/**
 * The parts of Tooltip with the classes of its theme, to arrange its DOM yourself.
 * `Tooltip` renders no element and takes `ui`. Each part is UI SDK's, with the same props, slots and events.
 */
export const Tooltip: Parts['root'] = parts.root
export const TooltipTrigger: Parts['trigger'] = parts.trigger
export const TooltipContent: Parts['content'] = parts.content
export const TooltipArrow: Parts['arrow'] = parts.arrow
export const TooltipShortcut: Parts['shortcut'] = parts.shortcut
export const TooltipText: Parts['text'] = parts.text
export const TooltipKbds: Parts['kbds'] = parts.kbds

/** Gives the parts below the calling component the classes of the Tooltip theme, for a component of your own around them. */
export const useTooltipParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Content: typeof Content
  Arrow: typeof Arrow
  Shortcut: typeof Shortcut
} = { Root, Trigger, Content, Arrow, Shortcut }
