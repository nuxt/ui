import { listbox } from '@ui-sdk/core/listbox'
import { Listbox as Root, ListboxGroup as Group, ListboxGroupLabel as GroupLabel, ListboxSeparator as Separator, ListboxItem as Item, ListboxItemIcon as ItemIcon, ListboxItemIndicator as ItemIndicator, ListboxItems as Items } from '@ui-sdk/vue/listbox'
import theme from '../theme/listbox'
import UAvatar from '../components/Avatar.vue'
import UChip from '../components/Chip.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'listbox', {
  root: typeof Root
  group: typeof Group
  groupLabel: typeof GroupLabel
  separator: typeof Separator
  item: typeof Item
  itemIcon: typeof ItemIcon
  itemIndicator: typeof ItemIndicator
  items: typeof Items
}, {
  itemLeadingAvatar: typeof UAvatar
  itemLeadingChip: typeof UChip
  itemWrapper: 'span'
  itemLabel: 'span'
  itemDescription: 'span'
  itemTrailing: 'span'
}>

const parts: Parts = styledParts('listbox', theme, {
  root: Root,
  group: Group,
  groupLabel: GroupLabel,
  separator: Separator,
  item: Item,
  itemIcon: ItemIcon,
  itemIndicator: ItemIndicator,
  items: Items
}, {
  itemLeadingAvatar: UAvatar,
  itemLeadingChip: UChip,
  itemWrapper: 'span',
  itemLabel: 'span',
  itemDescription: 'span',
  itemTrailing: 'span'
}, {
  variants: fieldVariants,
  primitives: [listbox]
})

/**
 * The parts of Listbox with the classes of its theme, to arrange its DOM yourself.
 * `Listbox` is the `role="listbox"` element and takes the variants (`color`, `size`, `highlight`), `ui` and `class`.
 * Like `UListbox`, it takes its size, its error color and its highlight from the Field around it.
 * Each part is UI SDK's, with the same props, slots and events. A part must sit inside `Listbox`, so the empty
 * and loading messages of `UListbox`, which sit beside the list, are not parts: render your own next to it.
 */
export const Listbox: Parts['root'] = parts.root
export const ListboxGroup: Parts['group'] = parts.group
export const ListboxGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const ListboxSeparator: Parts['separator'] = parts.separator
export const ListboxItem: Parts['item'] = parts.item
export const ListboxItemIcon: Parts['itemIcon'] = parts.itemIcon
export const ListboxItemIndicator: Parts['itemIndicator'] = parts.itemIndicator
export const ListboxItemLeadingAvatar: Parts['itemLeadingAvatar'] = parts.itemLeadingAvatar
export const ListboxItemLeadingChip: Parts['itemLeadingChip'] = parts.itemLeadingChip
export const ListboxItemWrapper: Parts['itemWrapper'] = parts.itemWrapper
export const ListboxItemLabel: Parts['itemLabel'] = parts.itemLabel
export const ListboxItemDescription: Parts['itemDescription'] = parts.itemDescription
export const ListboxItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const ListboxItems: Parts['items'] = parts.items

/** Gives the parts below the calling component the classes of the Listbox theme, for a component of your own around them. */
export const useListboxParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Group: typeof Group
  GroupLabel: typeof GroupLabel
  Separator: typeof Separator
  Item: typeof Item
  ItemIcon: typeof ItemIcon
  ItemIndicator: typeof ItemIndicator
  Items: typeof Items
} = { Root, Group, GroupLabel, Separator, Item, ItemIcon, ItemIndicator, Items }
