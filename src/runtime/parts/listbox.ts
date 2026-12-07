import { Listbox as Root, ListboxGroup as Group, ListboxGroupLabel as GroupLabel, ListboxSeparator as Separator, ListboxItem as Item, ListboxItemIcon as ItemIcon, ListboxItemIndicator as ItemIndicator } from '@ui-sdk/vue/listbox'
import theme from '../theme/listbox'
import UAvatar from '../components/Avatar.vue'
import UChip from '../components/Chip.vue'
import { fieldVariants, styledParts } from '../utils/parts'

/**
 * The parts of Listbox with the classes of its theme, to arrange its DOM yourself.
 * `ListboxRoot` is the `role="listbox"` element and takes the variants (`color`, `size`, `highlight`), `ui` and `class`.
 * Like `UListbox`, it takes its size, its error color and its highlight from the Field around it.
 * Each part is UI SDK's, with the same props, slots and events. A part must sit inside `ListboxRoot`, so the empty
 * and loading messages of `UListbox`, which sit beside the list, are not parts: render your own next to it.
 */
export const {
  root: ListboxRoot,
  group: ListboxGroup,
  groupLabel: ListboxGroupLabel,
  separator: ListboxSeparator,
  item: ListboxItem,
  itemIcon: ListboxItemIcon,
  itemIndicator: ListboxItemIndicator,
  itemLeadingAvatar: ListboxItemLeadingAvatar,
  itemLeadingChip: ListboxItemLeadingChip,
  itemWrapper: ListboxItemWrapper,
  itemLabel: ListboxItemLabel,
  itemDescription: ListboxItemDescription,
  itemTrailing: ListboxItemTrailing
} = styledParts('listbox', theme, {
  root: Root,
  group: Group,
  groupLabel: GroupLabel,
  separator: Separator,
  item: Item,
  itemIcon: ItemIcon,
  itemIndicator: ItemIndicator
}, {
  itemLeadingAvatar: UAvatar,
  itemLeadingChip: UChip,
  itemWrapper: 'span',
  itemLabel: 'span',
  itemDescription: 'span',
  itemTrailing: 'span'
}, {
  variants: fieldVariants
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Group, GroupLabel, Separator, Item, ItemIcon, ItemIndicator }
