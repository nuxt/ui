import { tree } from '@ui-sdk/core/tree'
import { Tree as Root, TreeItems as Items, TreeItem as Item, TreeItemLabel as Label, TreeItemIndicator as Indicator, TreeItemCheckbox as Checkbox, TreeGroup as Group } from '@ui-sdk/vue/tree'
import theme from '../theme/tree'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'tree', {
  root: typeof Root
  item: typeof Item
  itemLabel: [typeof Label, 'label']
  itemCheckbox: [typeof Checkbox, 'checkbox']
  itemIndicator: [typeof Indicator, 'indicator']
  group: typeof Group
}, {
  itemIcon: typeof UIcon
  itemText: 'span'
  itemTrailing: 'span'
  itemTrailingIcon: typeof UIcon
}>

const parts: Parts = styledParts('tree', theme, {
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
}, {
  primitives: [tree]
})

/**
 * The parts of Tree with the classes of its theme, to arrange its DOM yourself.
 * `Tree` takes the variants (`size`, `color`, `nested`, `virtualize`) and `ui`.
 * `TreeItem` holds the focus and the group of its children, `TreeItemLabel` is the row.
 * Each part is UI SDK's, under its name, with the same props, slots and events.
 */
export const Tree: Parts['root'] = parts.root
export const TreeItem: Parts['item'] = parts.item
export const TreeItemLabel: Parts['itemLabel'] = parts.itemLabel
export const TreeItemCheckbox: Parts['itemCheckbox'] = parts.itemCheckbox
export const TreeItemIndicator: Parts['itemIndicator'] = parts.itemIndicator
export const TreeGroup: Parts['group'] = parts.group
export const TreeItemIcon: Parts['itemIcon'] = parts.itemIcon
export const TreeItemText: Parts['itemText'] = parts.itemText
export const TreeItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const TreeItemTrailingIcon: Parts['itemTrailingIcon'] = parts.itemTrailingIcon

/** Gives the parts below the calling component the classes of the Tree theme, for a component of your own around them. */
export const useTreeParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. `Items` renders the items of the root, unstyled. */
export const unstyled: {
  Root: typeof Root
  Items: typeof Items
  Item: typeof Item
  ItemLabel: typeof Label
  ItemIndicator: typeof Indicator
  ItemCheckbox: typeof Checkbox
  Group: typeof Group
} = { Root, Items, Item, ItemLabel: Label, ItemIndicator: Indicator, ItemCheckbox: Checkbox, Group }

/** UI SDK's helpers for trees as data: items from file paths, the rows that show, and checkbox states. */
export { toggleTreeChecked, treeCheckedStates, treeFromPaths, visibleTreeRows } from '@ui-sdk/vue/tree'
