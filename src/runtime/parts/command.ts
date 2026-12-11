import { command } from '@ui-sdk/core/command'
import { Command as Root, CommandInput as Input, CommandStatus as Status, CommandEmpty as Empty, CommandList as List, CommandPage as Page, CommandGroup as Group, CommandGroupLabel as GroupLabel, CommandItem as Item, CommandItemIcon as ItemIcon, CommandItemText as ItemText, CommandItems as Items, CommandShortcut as Shortcut, CommandSeparator as Separator } from '@ui-sdk/vue/command'
import theme from '../theme/command'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UChip from '../components/Chip.vue'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'command', {
  root: typeof Root
  input: typeof Input
  status: typeof Status
  empty: typeof Empty
  list: typeof List
  page: typeof Page
  group: typeof Group
  groupLabel: typeof GroupLabel
  item: typeof Item
  itemIcon: typeof ItemIcon
  itemText: typeof ItemText
  items: typeof Items
  shortcut: typeof Shortcut
  separator: typeof Separator
}, {
  inputGroup: 'div'
  inputIcon: typeof UIcon
  back: typeof UButton
  close: typeof UButton
  itemLeadingAvatar: typeof UAvatar
  itemLeadingChip: typeof UChip
  itemWrapper: 'span'
  itemDescription: 'span'
  itemTrailing: 'span'
  itemTrailingIcon: typeof UIcon
  footer: 'div'
}>

const parts: Parts = styledParts('command', theme, {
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
  direct: ['list'],
  primitives: [command]
})

/**
 * The parts of Command with the classes of its theme, to arrange its DOM yourself.
 * `Command` renders the `div` around the command and takes the variants (`size`, `loading`), `ui` and `class`.
 * Each part is UI SDK's, with the same props, slots and events. `CommandBack` and `CommandClose` are Buttons
 * with the classes of the theme: wire them to `controller.pop()` and to what closes the command.
 */
export const Command: Parts['root'] = parts.root
export const CommandInput: Parts['input'] = parts.input
export const CommandStatus: Parts['status'] = parts.status
export const CommandEmpty: Parts['empty'] = parts.empty
export const CommandList: Parts['list'] = parts.list
export const CommandPage: Parts['page'] = parts.page
export const CommandGroup: Parts['group'] = parts.group
export const CommandGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const CommandItem: Parts['item'] = parts.item
export const CommandItemIcon: Parts['itemIcon'] = parts.itemIcon
export const CommandItemText: Parts['itemText'] = parts.itemText
export const CommandItems: Parts['items'] = parts.items
export const CommandShortcut: Parts['shortcut'] = parts.shortcut
export const CommandSeparator: Parts['separator'] = parts.separator
export const CommandInputGroup: Parts['inputGroup'] = parts.inputGroup
export const CommandInputIcon: Parts['inputIcon'] = parts.inputIcon
export const CommandBack: Parts['back'] = parts.back
export const CommandClose: Parts['close'] = parts.close
export const CommandItemLeadingAvatar: Parts['itemLeadingAvatar'] = parts.itemLeadingAvatar
export const CommandItemLeadingChip: Parts['itemLeadingChip'] = parts.itemLeadingChip
export const CommandItemWrapper: Parts['itemWrapper'] = parts.itemWrapper
export const CommandItemDescription: Parts['itemDescription'] = parts.itemDescription
export const CommandItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const CommandItemTrailingIcon: Parts['itemTrailingIcon'] = parts.itemTrailingIcon
export const CommandFooter: Parts['footer'] = parts.footer

/** Gives the parts below the calling component the classes of the Command theme, for a component of your own around them. */
export const useCommandParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Input: typeof Input
  Status: typeof Status
  Empty: typeof Empty
  List: typeof List
  Page: typeof Page
  Group: typeof Group
  GroupLabel: typeof GroupLabel
  Item: typeof Item
  ItemIcon: typeof ItemIcon
  ItemText: typeof ItemText
  Items: typeof Items
  Shortcut: typeof Shortcut
  Separator: typeof Separator
} = { Root, Input, Status, Empty, List, Page, Group, GroupLabel, Item, ItemIcon, ItemText, Items, Shortcut, Separator }
