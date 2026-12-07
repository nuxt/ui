import { Command as Root, CommandInput as Input, CommandStatus as Status, CommandEmpty as Empty, CommandList as List, CommandPage as Page, CommandGroup as Group, CommandGroupLabel as GroupLabel, CommandItem as Item, CommandItemIcon as ItemIcon, CommandItemText as ItemText, CommandItems as Items, CommandShortcut as Shortcut, CommandSeparator as Separator } from '@ui-sdk/vue/command'
import theme from '../theme/command'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UChip from '../components/Chip.vue'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'

/**
 * The parts of Command with the classes of its theme, to arrange its DOM yourself.
 * `CommandRoot` renders the `div` around the command and takes the variants (`size`, `loading`), `ui` and `class`.
 * Each part is UI SDK's, with the same props, slots and events. `CommandBack` and `CommandClose` are Buttons
 * with the classes of the theme: wire them to `controller.pop()` and to what closes the command.
 */
export const {
  root: CommandRoot,
  input: CommandInput,
  status: CommandStatus,
  empty: CommandEmpty,
  list: CommandList,
  page: CommandPage,
  group: CommandGroup,
  groupLabel: CommandGroupLabel,
  item: CommandItem,
  itemIcon: CommandItemIcon,
  itemText: CommandItemText,
  items: CommandItems,
  shortcut: CommandShortcut,
  separator: CommandSeparator,
  inputGroup: CommandInputGroup,
  inputIcon: CommandInputIcon,
  back: CommandBack,
  close: CommandClose,
  itemLeadingAvatar: CommandItemLeadingAvatar,
  itemLeadingChip: CommandItemLeadingChip,
  itemWrapper: CommandItemWrapper,
  itemDescription: CommandItemDescription,
  itemTrailing: CommandItemTrailing,
  itemTrailingIcon: CommandItemTrailingIcon,
  footer: CommandFooter
} = styledParts('command', theme, {
  root: Root,
  input: Input,
  status: Status,
  empty: Empty,
  list: List,
  page: Page,
  group: Group,
  groupLabel: GroupLabel,
  item: Item,
  itemIcon: ItemIcon,
  itemText: ItemText,
  items: Items,
  shortcut: Shortcut,
  separator: Separator
}, {
  inputGroup: 'div',
  inputIcon: UIcon,
  back: UButton,
  close: UButton,
  itemLeadingAvatar: UAvatar,
  itemLeadingChip: UChip,
  itemWrapper: 'span',
  itemDescription: 'span',
  itemTrailing: 'span',
  itemTrailingIcon: UIcon,
  footer: 'div'
}, {
  direct: ['list']
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Input, Status, Empty, List, Page, Group, GroupLabel, Item, ItemIcon, ItemText, Items, Shortcut, Separator }
