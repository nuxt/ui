import { NavigationMenu as Root, NavigationMenuList as List, NavigationMenuItem as Item, NavigationMenuTrigger as Trigger, NavigationMenuContent as Content, NavigationMenuLink as Link, NavigationMenuLinkIcon as LinkIcon, NavigationMenuIndicator as Indicator, NavigationMenuViewport as Viewport } from '@ui-sdk/vue/navigation-menu'
import { defineComponent, h, inject, provide } from 'vue'
import type { Component, FunctionalComponent, InjectionKey } from 'vue'
import theme from '../theme/navigation-menu'
import UAvatar from '../components/Avatar.vue'
import UBadge from '../components/Badge.vue'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'navigationMenu', {
  root: typeof Root
  list: typeof List
  item: typeof Item
  trigger: typeof Trigger
  content: typeof Content
  link: typeof Link
  linkIcon: typeof LinkIcon
  childLink: [typeof Link, 'childLink']
  childLinkIcon: [typeof LinkIcon, 'childLinkIcon']
  indicator: typeof Indicator
  viewport: typeof Viewport
}, {
  linkLeadingAvatar: typeof UAvatar
  linkLabel: 'span'
  linkLabelExternalIcon: typeof UIcon
  linkTrailing: 'span'
  linkTrailingBadge: typeof UBadge
  linkTrailingIcon: typeof UIcon
  group: 'li'
  groupLabel: 'span'
  groupList: 'ul'
  separator: 'li'
  childList: 'ul'
  childLabel: 'li'
  childItem: 'li'
  childLinkWrapper: 'div'
  childLinkLabel: 'p'
  childLinkDescription: 'p'
  arrow: 'div'
}, never, {}, 'disabled'>

const parts: Parts = styledParts('navigationMenu', theme, {
  root: Root,
  list: List,
  item: Item,
  trigger: Trigger,
  content: Content,
  link: Link,
  linkIcon: LinkIcon,
  childLink: [Link, 'childLink'],
  childLinkIcon: [LinkIcon, 'childLinkIcon'],
  indicator: Indicator,
  viewport: Viewport
}, {
  linkLeadingAvatar: UAvatar,
  linkLabel: 'span',
  linkLabelExternalIcon: UIcon,
  linkTrailing: 'span',
  linkTrailingBadge: UBadge,
  linkTrailingIcon: UIcon,
  group: 'li',
  groupLabel: 'span',
  groupList: 'ul',
  separator: 'li',
  childList: 'ul',
  childLabel: 'li',
  childItem: 'li',
  childLinkWrapper: 'div',
  childLinkLabel: 'p',
  childLinkDescription: 'p',
  arrow: 'div'
}, {
  // The highlight takes the color of the menu, unless it has its own
  variants: (_props, resolved) => () => ({ highlightColor: resolved.highlightColor || resolved.color }),
  // `disabled` is a prop of UI SDK's trigger: it reaches it and picks the classes
  attributes: ['disabled']
})

// A panel tells the links in it to take the classes of a child link. A menu inside it starts over
const inPanel: InjectionKey<boolean> = Symbol('navigation-menu-panel')

const StyledRoot = defineComponent({
  name: 'NavigationMenu',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    provide(inPanel, false)
    return () => h(parts.root, attrs, slots)
  }
}) as unknown as Parts['root']

const StyledContent = defineComponent({
  name: 'NavigationMenuContent',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    provide(inPanel, true)
    return () => h(parts.content, attrs, slots)
  }
}) as unknown as Parts['content']

// `current` marks the link `active`, unless `active` says otherwise
const StyledLink: FunctionalComponent = (_, { attrs, slots }) => h((inject(inPanel, false) ? parts.childLink : parts.link) as Component, { active: attrs.current, ...attrs }, slots)
StyledLink.displayName = 'NavigationMenuLink'
StyledLink.inheritAttrs = false

const StyledLinkIcon: FunctionalComponent = (_, { attrs, slots }) => h((inject(inPanel, false) ? parts.childLinkIcon : parts.linkIcon) as Component, attrs, slots)
StyledLinkIcon.displayName = 'NavigationMenuLinkIcon'
StyledLinkIcon.inheritAttrs = false

/**
 * The parts of NavigationMenu with the classes of its theme, to arrange its DOM yourself.
 * `NavigationMenu` takes the variants (`color`, `variant`, `orientation`, `contentOrientation`, `highlight`, `collapsed`), `ui` and `class`.
 * A link or a trigger takes `active` and `disabled` for itself, and a link with `current` is `active`. In a `NavigationMenuContent`,
 * a link and its icon take the classes of a link of a panel. Each part is UI SDK's, with the same props, slots and events.
 * With a `#render` slot, `NavigationMenuLink` is bound to what you render, like a `ULink`.
 */
export const NavigationMenu: Parts['root'] = StyledRoot
export const NavigationMenuList: Parts['list'] = parts.list
export const NavigationMenuItem: Parts['item'] = parts.item
export const NavigationMenuTrigger: Parts['trigger'] = parts.trigger
export const NavigationMenuContent: Parts['content'] = StyledContent
export const NavigationMenuLink: Parts['link'] = StyledLink as unknown as Parts['link']
export const NavigationMenuLinkIcon: Parts['linkIcon'] = StyledLinkIcon as unknown as Parts['linkIcon']
export const NavigationMenuIndicator: Parts['indicator'] = parts.indicator
export const NavigationMenuViewport: Parts['viewport'] = parts.viewport
export const NavigationMenuLinkLeadingAvatar: Parts['linkLeadingAvatar'] = parts.linkLeadingAvatar
export const NavigationMenuLinkLabel: Parts['linkLabel'] = parts.linkLabel
export const NavigationMenuLinkLabelExternalIcon: Parts['linkLabelExternalIcon'] = parts.linkLabelExternalIcon
export const NavigationMenuLinkTrailing: Parts['linkTrailing'] = parts.linkTrailing
export const NavigationMenuLinkTrailingBadge: Parts['linkTrailingBadge'] = parts.linkTrailingBadge
export const NavigationMenuLinkTrailingIcon: Parts['linkTrailingIcon'] = parts.linkTrailingIcon
export const NavigationMenuGroup: Parts['group'] = parts.group
export const NavigationMenuGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const NavigationMenuGroupList: Parts['groupList'] = parts.groupList
export const NavigationMenuSeparator: Parts['separator'] = parts.separator
export const NavigationMenuChildList: Parts['childList'] = parts.childList
export const NavigationMenuChildLabel: Parts['childLabel'] = parts.childLabel
export const NavigationMenuChildItem: Parts['childItem'] = parts.childItem
export const NavigationMenuChildLinkWrapper: Parts['childLinkWrapper'] = parts.childLinkWrapper
export const NavigationMenuChildLinkLabel: Parts['childLinkLabel'] = parts.childLinkLabel
export const NavigationMenuChildLinkDescription: Parts['childLinkDescription'] = parts.childLinkDescription
export const NavigationMenuArrow: Parts['arrow'] = parts.arrow

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  List: typeof List
  Item: typeof Item
  Trigger: typeof Trigger
  Content: typeof Content
  Link: typeof Link
  LinkIcon: typeof LinkIcon
  Indicator: typeof Indicator
  Viewport: typeof Viewport
} = { Root, List, Item, Trigger, Content, Link, LinkIcon, Indicator, Viewport }
