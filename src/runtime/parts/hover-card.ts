import { hoverCard } from '@ui-sdk/core/hover-card'
import { HoverCard as Root, HoverCardTrigger as Trigger, HoverCardContent as Content, HoverCardArrow as Arrow } from '@ui-sdk/vue/hover-card'
import theme from '../theme/hover-card'
import ULink from '../components/Link.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'hoverCard', {
  root: typeof Root
  trigger: typeof Trigger
  content: typeof Content
  arrow: typeof Arrow
}, {}, never, {
  trigger: typeof ULink
}>

const parts: Parts = styledParts('hoverCard', theme, {
  root: Root,
  trigger: Trigger,
  content: Content,
  arrow: Arrow
}, {}, {
  buttons: {
    trigger: [ULink]
  },
  primitives: [hoverCard]
})

/**
 * The parts of HoverCard with the classes of its theme, to arrange its DOM yourself.
 * `HoverCard` renders no element and takes `ui`. Each part is UI SDK's, with the same props, slots and events.
 * `HoverCardTrigger` is a Link and takes its props, like `to` or `href`. With a `#render` slot it is bound to what you render.
 */
export const HoverCard: Parts['root'] = parts.root
export const HoverCardTrigger: Parts['trigger'] = parts.trigger
export const HoverCardContent: Parts['content'] = parts.content
export const HoverCardArrow: Parts['arrow'] = parts.arrow

/** Gives the parts below the calling component the classes of the HoverCard theme, for a component of your own around them. */
export const useHoverCardParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Content: typeof Content
  Arrow: typeof Arrow
} = { Root, Trigger, Content, Arrow }
