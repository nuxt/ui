import { triggerMenu } from '@ui-sdk/core/trigger-menu'
import { TriggerMenu as Root, TriggerMenuInput as Input, TriggerMenuContent as Content, TriggerMenuEmpty as Empty, TriggerMenuStatus as Status, TriggerMenuHint as Hint, TriggerMenuList as List, TriggerMenuGroup as Group, TriggerMenuGroupLabel as GroupLabel, TriggerMenuSeparator as Separator, TriggerMenuItem as Item, TriggerMenuItemIcon as ItemIcon, TriggerMenuItems as Items } from '@ui-sdk/vue/trigger-menu'
import theme from '../theme/trigger-menu'
import UAvatar from '../components/Avatar.vue'
import UChip from '../components/Chip.vue'
import UIcon from '../components/Icon.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'triggerMenu', {
  root: typeof Root
  input: typeof Input
  content: typeof Content
  empty: typeof Empty
  status: typeof Status
  hint: typeof Hint
  list: typeof List
  group: typeof Group
  groupLabel: typeof GroupLabel
  separator: typeof Separator
  item: typeof Item
  itemIcon: typeof ItemIcon
  items: typeof Items
}, {
  root: 'div'
  leading: 'span'
  leadingIcon: typeof UIcon
  leadingAvatar: typeof UAvatar
  trailing: 'span'
  trailingIcon: typeof UIcon
  itemLeadingAvatar: typeof UAvatar
  itemLeadingChip: typeof UChip
  itemWrapper: 'span'
  itemLabel: 'span'
  itemDescription: 'span'
  itemTrailing: 'span'
}>

const parts: Parts = styledParts('triggerMenu', theme, {
  root: Root,
  input: Input,
  content: Content,
  empty: Empty,
  status: Status,
  hint: Hint,
  list: List,
  group: Group,
  groupLabel: GroupLabel,
  separator: Separator,
  item: Item,
  itemIcon: ItemIcon,
  items: Items
}, {
  root: 'div',
  leading: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  trailing: 'span',
  trailingIcon: UIcon,
  itemLeadingAvatar: UAvatar,
  itemLeadingChip: UChip,
  itemWrapper: 'span',
  itemLabel: 'span',
  itemDescription: 'span',
  itemTrailing: 'span'
}, {
  variants: fieldVariants,
  direct: ['content'],
  primitives: [triggerMenu]
})

/**
 * The parts of TriggerMenu with the classes of its theme, to arrange its DOM yourself.
 * `TriggerMenu` renders the `div` around the textarea and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `UTriggerMenu`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. With a `#render` slot it is bound to what you render.
 */
export const TriggerMenu: Parts['root'] = parts.root
export const TriggerMenuInput: Parts['input'] = parts.input
export const TriggerMenuContent: Parts['content'] = parts.content
export const TriggerMenuEmpty: Parts['empty'] = parts.empty
export const TriggerMenuStatus: Parts['status'] = parts.status
export const TriggerMenuHint: Parts['hint'] = parts.hint
export const TriggerMenuList: Parts['list'] = parts.list
export const TriggerMenuGroup: Parts['group'] = parts.group
export const TriggerMenuGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const TriggerMenuSeparator: Parts['separator'] = parts.separator
export const TriggerMenuItem: Parts['item'] = parts.item
export const TriggerMenuItemIcon: Parts['itemIcon'] = parts.itemIcon
export const TriggerMenuLeading: Parts['leading'] = parts.leading
export const TriggerMenuLeadingIcon: Parts['leadingIcon'] = parts.leadingIcon
export const TriggerMenuLeadingAvatar: Parts['leadingAvatar'] = parts.leadingAvatar
export const TriggerMenuTrailing: Parts['trailing'] = parts.trailing
export const TriggerMenuTrailingIcon: Parts['trailingIcon'] = parts.trailingIcon
export const TriggerMenuItemLeadingAvatar: Parts['itemLeadingAvatar'] = parts.itemLeadingAvatar
export const TriggerMenuItemLeadingChip: Parts['itemLeadingChip'] = parts.itemLeadingChip
export const TriggerMenuItemWrapper: Parts['itemWrapper'] = parts.itemWrapper
export const TriggerMenuItemLabel: Parts['itemLabel'] = parts.itemLabel
export const TriggerMenuItemDescription: Parts['itemDescription'] = parts.itemDescription
export const TriggerMenuItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const TriggerMenuItems: Parts['items'] = parts.items

/** Gives the parts below the calling component the classes of the TriggerMenu theme, for a component of your own around them. */
export const useTriggerMenuParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Input: typeof Input
  Content: typeof Content
  Empty: typeof Empty
  Status: typeof Status
  Hint: typeof Hint
  List: typeof List
  Group: typeof Group
  GroupLabel: typeof GroupLabel
  Separator: typeof Separator
  Item: typeof Item
  ItemIcon: typeof ItemIcon
  Items: typeof Items
} = { Root, Input, Content, Empty, Status, Hint, List, Group, GroupLabel, Separator, Item, ItemIcon, Items }

/** Turns an `<input>` or a `<textarea>` into the `editor` a TriggerMenu reads and writes. */
export { textFieldAdapter } from '@ui-sdk/vue/trigger-menu'
