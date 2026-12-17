import { menu } from '@ui-sdk/core/menu'
import { Menu as Root, MenuTrigger as Trigger, MenuContextTrigger as ContextTrigger, MenuContent as Content, MenuItem as Item, MenuItemIcon as ItemIcon, MenuCheckboxItem as CheckboxItem, MenuRadioGroup as RadioGroup, MenuRadioItem as RadioItem, MenuItemIndicator as ItemIndicator, MenuShortcut as Shortcut, MenuGroup as Group, MenuGroupLabel as GroupLabel, MenuSeparator as Separator, MenuSub as Sub, MenuSubTrigger as SubTrigger, MenuSubContent as SubContent, MenuArrow as Arrow, MenuItems as Items } from '@ui-sdk/vue/menu'
import theme from '../theme/menu'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'menu', {
  root: typeof Root
  trigger: typeof Trigger
  contextTrigger: typeof ContextTrigger
  content: typeof Content
  item: typeof Item
  itemIcon: typeof ItemIcon
  checkboxItem: [typeof CheckboxItem, 'item']
  radioGroup: typeof RadioGroup
  radioItem: [typeof RadioItem, 'item']
  itemIndicator: typeof ItemIndicator
  shortcut: typeof Shortcut
  group: typeof Group
  groupLabel: typeof GroupLabel
  separator: typeof Separator
  sub: typeof Sub
  subTrigger: [typeof SubTrigger, 'item']
  subContent: [typeof SubContent, 'content']
  arrow: typeof Arrow
  items: typeof Items
}, {
  list: 'div'
  itemLeadingAvatar: typeof UAvatar
  itemWrapper: 'span'
  itemLabel: 'span'
  itemLabelExternalIcon: typeof UIcon
  itemDescription: 'span'
  itemTrailing: 'span'
  itemTrailingIcon: typeof UIcon
}, never, {
  trigger: typeof UButton
}>

const parts: Parts = styledParts('menu', theme, {
  root: Root,
  trigger: Trigger,
  contextTrigger: ContextTrigger,
  content: Content,
  item: Item,
  itemIcon: ItemIcon,
  checkboxItem: [CheckboxItem, 'item'],
  radioGroup: RadioGroup,
  radioItem: [RadioItem, 'item'],
  itemIndicator: ItemIndicator,
  shortcut: Shortcut,
  group: Group,
  groupLabel: GroupLabel,
  separator: Separator,
  sub: Sub,
  subTrigger: [SubTrigger, 'item'],
  subContent: [SubContent, 'content'],
  arrow: Arrow,
  items: Items
}, {
  list: 'div',
  itemLeadingAvatar: UAvatar,
  itemWrapper: 'span',
  itemLabel: 'span',
  itemLabelExternalIcon: UIcon,
  itemDescription: 'span',
  itemTrailing: 'span',
  itemTrailingIcon: UIcon
}, {
  direct: ['content'],
  buttons: { trigger: [UButton] },
  primitives: [[menu, { 'checkbox-item': 'item', 'radio-item': 'item' }]],
  wrapped: ['subTrigger'],
  // Between the menu and its items, like in UMenu
  attrs: { list: { role: 'presentation' } }
})

/**
 * The parts of Menu with the classes of its theme, to arrange its DOM yourself.
 * `Menu` renders no element: it takes the variants (`size`, `arrow`, `color`) and `ui`.
 * An item takes `color`, `active` and `loading` for itself, and a `destructive` one without a `color` reads as an `error` one. The checkbox and radio items,
 * and a submenu's trigger and content, share the classes of the item and of the content.
 * Each part is UI SDK's, with the same props, slots and events. `MenuTrigger` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render, and with a `controller` it works outside a `Menu`.
 */
export const Menu: Parts['root'] = parts.root
export const MenuTrigger: Parts['trigger'] = parts.trigger
export const MenuContextTrigger: Parts['contextTrigger'] = parts.contextTrigger
export const MenuContent: Parts['content'] = parts.content
export const MenuItem: Parts['item'] = parts.item
export const MenuItemIcon: Parts['itemIcon'] = parts.itemIcon
export const MenuCheckboxItem: Parts['checkboxItem'] = parts.checkboxItem
export const MenuRadioGroup: Parts['radioGroup'] = parts.radioGroup
export const MenuRadioItem: Parts['radioItem'] = parts.radioItem
export const MenuItemIndicator: Parts['itemIndicator'] = parts.itemIndicator
export const MenuShortcut: Parts['shortcut'] = parts.shortcut
export const MenuGroup: Parts['group'] = parts.group
export const MenuGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const MenuSeparator: Parts['separator'] = parts.separator
export const MenuSub: Parts['sub'] = parts.sub
export const MenuSubTrigger: Parts['subTrigger'] = parts.subTrigger
export const MenuSubContent: Parts['subContent'] = parts.subContent
export const MenuList: Parts['list'] = parts.list
export const MenuArrow: Parts['arrow'] = parts.arrow
export const MenuItemLeadingAvatar: Parts['itemLeadingAvatar'] = parts.itemLeadingAvatar
export const MenuItemWrapper: Parts['itemWrapper'] = parts.itemWrapper
export const MenuItemLabel: Parts['itemLabel'] = parts.itemLabel
export const MenuItemLabelExternalIcon: Parts['itemLabelExternalIcon'] = parts.itemLabelExternalIcon
export const MenuItemDescription: Parts['itemDescription'] = parts.itemDescription
export const MenuItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const MenuItemTrailingIcon: Parts['itemTrailingIcon'] = parts.itemTrailingIcon
export const MenuItems: Parts['items'] = parts.items

/** Gives the parts below the calling component the classes of the Menu theme, for a component of your own around them. */
export const useMenuParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  ContextTrigger: typeof ContextTrigger
  Content: typeof Content
  Item: typeof Item
  ItemIcon: typeof ItemIcon
  CheckboxItem: typeof CheckboxItem
  RadioGroup: typeof RadioGroup
  RadioItem: typeof RadioItem
  ItemIndicator: typeof ItemIndicator
  Shortcut: typeof Shortcut
  Group: typeof Group
  GroupLabel: typeof GroupLabel
  Separator: typeof Separator
  Sub: typeof Sub
  SubTrigger: typeof SubTrigger
  SubContent: typeof SubContent
  Arrow: typeof Arrow
  Items: typeof Items
} = { Root, Trigger, ContextTrigger, Content, Item, ItemIcon, CheckboxItem, RadioGroup, RadioItem, ItemIndicator, Shortcut, Group, GroupLabel, Separator, Sub, SubTrigger, SubContent, Arrow, Items }
