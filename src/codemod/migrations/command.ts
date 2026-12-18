import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule, PropRule } from '../components'
import { migrateComponents, migrateExposed } from '../components'
import { VIRTUALIZE } from '../virtualize'

const SECTION = 'command'

const remove = (names: string[]) => Object.fromEntries(names.map(name => [name, { remove: true } satisfies PropRule]))
const GROUPS = 'it is `items` now: each group is `{ type: \'group\', label, items }`, an item\'s `children` are `items` and its `kbds` a `shortcut`'

const SEARCH: ComponentRule = {
  props: { groups: { to: 'items', report: GROUPS }, searchTerm: { to: 'query' }, ...remove(['fuse', 'searchDelay']) }
}

const RULES: Record<string, ComponentRule> = {
  CommandPalette: {
    props: {
      groups: { to: 'items', report: GROUPS },
      searchTerm: { to: 'query' },
      modelValue: { report: 'Command holds no selection: `v-model` is the highlighted command, listen to `@action` or the item\'s `onSelect`' },
      virtualize: VIRTUALIZE,
      ...remove(['multiple', 'by', 'selectedIcon', 'selectionBehavior', 'searchDelay', 'preserveGroupOrder', 'childrenIcon', 'highlightOnHover', 'as'])
    },
    templateSlotReports: { 'group-label': 'removed' },
    slots: { content: 'list', viewport: 'list', label: 'groupLabel', itemLeadingIcon: 'itemIcon', itemLabel: 'itemText', itemLabelBase: 'itemText', itemTrailingKbds: 'shortcut' },
    slotReports: { itemLabelPrefix: 'removed with item `prefix`', itemLabelSuffix: 'removed with item `suffix`', itemTrailingHighlightedIcon: 'removed' }
  },
  DashboardSearch: SEARCH,
  ContentSearch: { props: { groups: SEARCH.props!.groups!, searchTerm: SEARCH.props!.searchTerm!, fuse: { remove: true } } }
}

/** CommandPalette is Command: `groups` is `items`, `search-term` is `query`, the selection and Fuse props go. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
  migrateExposed(ctx, SECTION, ['DashboardSearch', 'ContentSearch'], { commandPaletteRef: { to: 'commandRef' } })
}

export default {
  section: SECTION,
  run
} satisfies Migration
