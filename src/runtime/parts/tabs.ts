import { tabs } from '@ui-sdk/core/tabs'
import { Tabs as Root, TabsList as List, TabsTab as Tab, TabsTabIcon as TabIcon, TabsIndicator as Indicator, TabsPanel as Panel } from '@ui-sdk/vue/tabs'
import theme from '../theme/tabs'
import UAvatar from '../components/Avatar.vue'
import UBadge from '../components/Badge.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'tabs', {
  root: typeof Root
  list: typeof List
  tab: typeof Tab
  tabIcon: typeof TabIcon
  indicator: typeof Indicator
  panel: typeof Panel
}, {
  label: 'span'
  leadingAvatar: typeof UAvatar
  trailingBadge: typeof UBadge
}, 'root' | 'list' | 'panel'>

const parts: Parts = styledParts('tabs', theme, {
  root: Root,
  list: List,
  tab: Tab,
  tabIcon: TabIcon,
  indicator: Indicator,
  panel: Panel
}, {
  label: 'span',
  leadingAvatar: UAvatar,
  trailingBadge: UBadge
}, {
  as: { primitive: tabs, parts: ['root', 'list', 'panel'] },
  primitives: [tabs]
})

/**
 * The parts of Tabs with the classes of its theme, to arrange its DOM yourself.
 * `Tabs` takes the variants (`color`, `variant`, `size`, `orientation`, `square`), `ui` and `class`.
 * Each part is UI SDK's, with the same props, slots and events. `Tabs`, `TabsList` and `TabsPanel` take `as`.
 */
export const Tabs: Parts['root'] = parts.root
export const TabsList: Parts['list'] = parts.list
export const TabsTab: Parts['tab'] = parts.tab
export const TabsTabIcon: Parts['tabIcon'] = parts.tabIcon
export const TabsIndicator: Parts['indicator'] = parts.indicator
export const TabsPanel: Parts['panel'] = parts.panel
export const TabsLabel: Parts['label'] = parts.label
export const TabsLeadingAvatar: Parts['leadingAvatar'] = parts.leadingAvatar
export const TabsTrailingBadge: Parts['trailingBadge'] = parts.trailingBadge

/** Gives the parts below the calling component the classes of the Tabs theme, for a component of your own around them. */
export const useTabsParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  List: typeof List
  Tab: typeof Tab
  TabIcon: typeof TabIcon
  Indicator: typeof Indicator
  Panel: typeof Panel
} = { Root, List, Tab, TabIcon, Indicator, Panel }
