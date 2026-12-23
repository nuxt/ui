import { defineComponent, h } from 'vue'
import theme from '../theme/breadcrumb'
import UAvatar from '../components/Avatar.vue'
import UIcon from '../components/Icon.vue'
import ULink from '../components/Link.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

// A link of the trail, without Link's own classes. Without `to`, the current page, a `span`
const Link = defineComponent({
  name: 'BreadcrumbLinkBase',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      // A bare `active` in a template is an empty string
      const active = attrs.active !== undefined && attrs.active !== false
      return h(ULink, { 'as': attrs.to || attrs.href ? undefined : 'span', ...attrs, 'raw': true, 'aria-current': active ? 'page' : undefined }, slots)
    }
  }
}) as unknown as typeof ULink

type Parts = StyledParts<typeof theme, 'breadcrumb', {}, {
  root: 'nav'
  list: 'ol'
  item: 'li'
  link: typeof ULink
  linkLeadingIcon: typeof UIcon
  linkLeadingAvatar: typeof UAvatar
  linkLabel: 'span'
  separator: 'li'
  separatorIcon: typeof UIcon
}, 'root'>

const parts: Parts = styledParts('breadcrumb', theme, {}, {
  root: 'nav',
  list: 'ol',
  item: 'li',
  link: Link,
  linkLeadingIcon: UIcon,
  linkLeadingAvatar: UAvatar,
  linkLabel: 'span',
  separator: 'li',
  separatorIcon: UIcon
}, {
  // A link's state picks its classes and reaches the link: `to` and `disabled` make it a link, `active` the current page
  attributes: ['to', 'active', 'disabled'],
  as: { parts: ['root'] },
  // Out of the list's items, like in UBreadcrumb
  attrs: { separator: { 'role': 'presentation', 'aria-hidden': 'true' } }
})

/**
 * The parts of Breadcrumb with the classes of its theme, to arrange its DOM yourself.
 * `Breadcrumb` takes the variants (`color`), `ui`, `class` and `as`. Give it an `aria-label`, `UBreadcrumb` uses `t('breadcrumb.label')`.
 * `BreadcrumbLink` is a `ULink` without its own classes: `to`, `active` and `disabled` pick its classes too, and `active` sets `aria-current="page"`.
 * `BreadcrumbSeparator` is a `li`: give it `role="presentation"` and `aria-hidden="true"`, like `UBreadcrumb`.
 */
export const Breadcrumb: Parts['root'] = parts.root
export const BreadcrumbList: Parts['list'] = parts.list
export const BreadcrumbItem: Parts['item'] = parts.item
export const BreadcrumbLink: Parts['link'] = parts.link
export const BreadcrumbLinkLeadingIcon: Parts['linkLeadingIcon'] = parts.linkLeadingIcon
export const BreadcrumbLinkLeadingAvatar: Parts['linkLeadingAvatar'] = parts.linkLeadingAvatar
export const BreadcrumbLinkLabel: Parts['linkLabel'] = parts.linkLabel
export const BreadcrumbSeparator: Parts['separator'] = parts.separator
export const BreadcrumbSeparatorIcon: Parts['separatorIcon'] = parts.separatorIcon

/** Gives the parts below the calling component the classes of the Breadcrumb theme, for a component of your own around them. */
export const useBreadcrumbParts: Parts['use'] = parts.use
