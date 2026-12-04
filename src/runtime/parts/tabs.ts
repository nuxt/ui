import { tabs } from '@ui-sdk/core/tabs'
import { Tabs as Root, TabsList as List, TabsTab as Tab, TabsTabIcon as TabIcon, TabsIndicator as Indicator, TabsPanel as Panel } from '@ui-sdk/vue/tabs'
import theme from '../theme/tabs'
import UAvatar from '../components/Avatar.vue'
import UBadge from '../components/Badge.vue'
import { styledParts } from '../utils/parts'

/**
 * The parts of Tabs with the classes of its theme, to arrange its DOM yourself.
 * `TabsRoot` takes the variants (`color`, `variant`, `size`, `orientation`, `square`), `ui` and `class`.
 * Each part is UI SDK's, with the same props, slots and events. `TabsRoot`, `TabsList` and `TabsPanel` take `as`.
 */
export const {
  root: TabsRoot,
  list: TabsList,
  tab: TabsTab,
  tabIcon: TabsTabIcon,
  indicator: TabsIndicator,
  panel: TabsPanel,
  label: TabsLabel,
  leadingAvatar: TabsLeadingAvatar,
  trailingBadge: TabsTrailingBadge
} = styledParts('tabs', theme, {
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
  as: { primitive: tabs, parts: ['root', 'list', 'panel'] }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, List, Tab, TabIcon, Indicator, Panel }
