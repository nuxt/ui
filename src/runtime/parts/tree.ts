import { Tree as Root, TreeItems as Items, TreeItem as Item, TreeItemLabel as Label, TreeItemIndicator as Indicator, TreeItemCheckbox as Checkbox, TreeGroup as Group } from '@ui-sdk/vue/tree'
import theme from '../theme/tree'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'

/**
 * The parts of Tree with the classes of its theme, to arrange its DOM yourself.
 * `TreeRoot` takes the variants (`size`, `color`, `nested`, `virtualize`) and `ui`.
 * `TreeItem` holds the focus and the group of its children, `TreeItemLabel` is the row.
 * Each part is UI SDK's, under its name apart from the root, with the same props, slots and events.
 */
export const {
  root: TreeRoot,
  item: TreeItem,
  itemLabel: TreeItemLabel,
  itemCheckbox: TreeItemCheckbox,
  itemIndicator: TreeItemIndicator,
  group: TreeGroup,
  itemIcon: TreeItemIcon,
  itemText: TreeItemText,
  itemTrailing: TreeItemTrailing,
  itemTrailingIcon: TreeItemTrailingIcon
} = styledParts('tree', theme, {
  root: Root,
  item: Item,
  // Named as UI SDK names them, styled by the theme's `label`, `checkbox` and `indicator`
  itemLabel: [Label, 'label'],
  itemCheckbox: [Checkbox, 'checkbox'],
  itemIndicator: [Indicator, 'indicator'],
  group: Group
}, {
  itemIcon: UIcon,
  itemText: 'span',
  itemTrailing: 'span',
  itemTrailingIcon: UIcon
})

/** UI SDK's parts as they are, without a class, for full control. `Items` renders the items of the root, unstyled. */
export const unstyled = { Root, Items, Item, ItemLabel: Label, ItemIndicator: Indicator, ItemCheckbox: Checkbox, Group }

/** UI SDK's helpers for trees as data: items from file paths, the rows that show, and checkbox states. */
export { toggleTreeChecked, treeCheckedStates, treeFromPaths, visibleTreeRows } from '@ui-sdk/vue/tree'
