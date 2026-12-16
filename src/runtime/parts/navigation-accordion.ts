import { accordion } from '@ui-sdk/core/accordion'
import { Accordion as Root, AccordionItem as Item, AccordionHeader as Header, AccordionTrigger as Trigger, AccordionPanel as Panel } from '@ui-sdk/vue/accordion'
import theme from '../theme/navigation-accordion'
import UAvatar from '../components/Avatar.vue'
import UBadge from '../components/Badge.vue'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'navigationAccordion', {
  root: typeof Root
  item: typeof Item
  header: typeof Header
  trigger: typeof Trigger
  panel: typeof Panel
}, {
  link: 'a'
  linkIcon: typeof UIcon
  linkLeadingAvatar: typeof UAvatar
  linkLabel: 'span'
  linkLabelExternalIcon: typeof UIcon
  linkTrailing: 'span'
  linkTrailingBadge: typeof UBadge
  linkTrailingIcon: typeof UIcon
  childList: 'ul'
  childItem: 'li'
  group: 'li'
  groupLabel: 'span'
  groupList: 'ul'
  separator: 'li'
}, 'root' | 'item' | 'header' | 'panel'>

const parts: Parts = styledParts('navigationAccordion', theme, {
  root: Root,
  item: Item,
  header: Header,
  trigger: Trigger,
  panel: Panel
}, {
  link: 'a',
  linkIcon: UIcon,
  linkLeadingAvatar: UAvatar,
  linkLabel: 'span',
  linkLabelExternalIcon: UIcon,
  linkTrailing: 'span',
  linkTrailingBadge: UBadge,
  linkTrailingIcon: UIcon,
  childList: 'ul',
  childItem: 'li',
  group: 'li',
  groupLabel: 'span',
  groupList: 'ul',
  separator: 'li'
}, {
  // The highlight takes the color of the accordion, unless it has its own
  variants: (_props, resolved) => () => ({ highlightColor: resolved.highlightColor || resolved.color }),
  as: { primitive: accordion, parts: ['root', 'item', 'header', 'panel'] }
})

/**
 * The parts of NavigationAccordion with the classes of its theme, to arrange its DOM yourself.
 * `NavigationAccordion` is UI SDK's accordion: put it in a `nav`. It takes the variants (`color`, `variant`, `highlight`), `ui` and `class`.
 * A link or a trigger takes `active` and `disabled` for itself. Each accordion part is UI SDK's, with the same props, slots and events.
 * `NavigationAccordion`, `NavigationAccordionItem`, `NavigationAccordionHeader` and `NavigationAccordionPanel` take `as`, like `ul`, `li` and `div` for a list of links.
 * `NavigationAccordionLink` is an `a`: give it an `href`, or render a `ULink` with its classes.
 */
export const NavigationAccordion: Parts['root'] = parts.root
export const NavigationAccordionItem: Parts['item'] = parts.item
export const NavigationAccordionHeader: Parts['header'] = parts.header
export const NavigationAccordionTrigger: Parts['trigger'] = parts.trigger
export const NavigationAccordionPanel: Parts['panel'] = parts.panel
export const NavigationAccordionLink: Parts['link'] = parts.link
export const NavigationAccordionLinkIcon: Parts['linkIcon'] = parts.linkIcon
export const NavigationAccordionLinkLeadingAvatar: Parts['linkLeadingAvatar'] = parts.linkLeadingAvatar
export const NavigationAccordionLinkLabel: Parts['linkLabel'] = parts.linkLabel
export const NavigationAccordionLinkLabelExternalIcon: Parts['linkLabelExternalIcon'] = parts.linkLabelExternalIcon
export const NavigationAccordionLinkTrailing: Parts['linkTrailing'] = parts.linkTrailing
export const NavigationAccordionLinkTrailingBadge: Parts['linkTrailingBadge'] = parts.linkTrailingBadge
export const NavigationAccordionLinkTrailingIcon: Parts['linkTrailingIcon'] = parts.linkTrailingIcon
export const NavigationAccordionChildList: Parts['childList'] = parts.childList
export const NavigationAccordionChildItem: Parts['childItem'] = parts.childItem
export const NavigationAccordionGroup: Parts['group'] = parts.group
export const NavigationAccordionGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const NavigationAccordionGroupList: Parts['groupList'] = parts.groupList
export const NavigationAccordionSeparator: Parts['separator'] = parts.separator

/** UI SDK's accordion parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Item: typeof Item
  Header: typeof Header
  Trigger: typeof Trigger
  Panel: typeof Panel
} = { Root, Item, Header, Trigger, Panel }
