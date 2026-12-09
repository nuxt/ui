import { HoverCard as Root, HoverCardTrigger as Trigger, HoverCardContent as Content, HoverCardArrow as Arrow } from '@ui-sdk/vue/hover-card'
import theme from '../theme/hover-card'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'hoverCard', {
  root: typeof Root
  trigger: typeof Trigger
  content: typeof Content
  arrow: typeof Arrow
}, {}>

const parts: Parts = styledParts('hoverCard', theme, {
  root: Root,
  trigger: Trigger,
  content: Content,
  arrow: Arrow
})

/**
 * The parts of HoverCard with the classes of its theme, to arrange its DOM yourself.
 * `HoverCard` renders no element and takes `ui`. Each part is UI SDK's, with the same props, slots and events.
 * `HoverCardTrigger` is an `a`: give it an `href`, or render a `ULink` in its `#render` slot.
 */
export const HoverCard: Parts['root'] = parts.root
export const HoverCardTrigger: Parts['trigger'] = parts.trigger
export const HoverCardContent: Parts['content'] = parts.content
export const HoverCardArrow: Parts['arrow'] = parts.arrow

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Content: typeof Content
  Arrow: typeof Arrow
} = { Root, Trigger, Content, Arrow }
