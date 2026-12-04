import { Menu as Root, MenuTrigger as Trigger, MenuContextTrigger as ContextTrigger, MenuContent as Content, MenuItem as Item, MenuItemIcon as ItemIcon, MenuCheckboxItem as CheckboxItem, MenuRadioGroup as RadioGroup, MenuRadioItem as RadioItem, MenuItemIndicator as ItemIndicator, MenuShortcut as Shortcut, MenuGroup as Group, MenuGroupLabel as GroupLabel, MenuSeparator as Separator, MenuSub as Sub, MenuSubTrigger as SubTrigger, MenuSubContent as SubContent } from '@ui-sdk/vue/menu'
import theme from '../theme/menu'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'

/**
 * The parts of Menu with the classes of its theme, to arrange its DOM yourself.
 * `MenuRoot` renders no element: it takes the variants (`size`, `arrow`, `color`) and `ui`.
 * An item takes `color`, `active` and `loading` for itself. The checkbox and radio items,
 * and a submenu's trigger and content, share the classes of the item and of the content.
 * Each part is UI SDK's, with the same props, slots and events. `MenuTrigger` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render, and with a `controller` it works outside a `MenuRoot`.
 */
export const {
  root: MenuRoot,
  trigger: MenuTrigger,
  contextTrigger: MenuContextTrigger,
  content: MenuContent,
  item: MenuItem,
  itemIcon: MenuItemIcon,
  checkboxItem: MenuCheckboxItem,
  radioGroup: MenuRadioGroup,
  radioItem: MenuRadioItem,
  itemIndicator: MenuItemIndicator,
  shortcut: MenuShortcut,
  group: MenuGroup,
  groupLabel: MenuGroupLabel,
  separator: MenuSeparator,
  sub: MenuSub,
  subTrigger: MenuSubTrigger,
  subContent: MenuSubContent,
  list: MenuList,
  arrow: MenuArrow,
  itemLeadingAvatar: MenuItemLeadingAvatar,
  itemWrapper: MenuItemWrapper,
  itemLabel: MenuItemLabel,
  itemLabelExternalIcon: MenuItemLabelExternalIcon,
  itemDescription: MenuItemDescription,
  itemTrailing: MenuItemTrailing,
  itemTrailingIcon: MenuItemTrailingIcon
} = styledParts('menu', theme, {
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
  subContent: [SubContent, 'content']
}, {
  list: 'div',
  arrow: 'div',
  itemLeadingAvatar: UAvatar,
  itemWrapper: 'span',
  itemLabel: 'span',
  itemLabelExternalIcon: UIcon,
  itemDescription: 'span',
  itemTrailing: 'span',
  itemTrailingIcon: UIcon
}, {
  direct: ['content'],
  buttons: { trigger: [UButton] }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Trigger, ContextTrigger, Content, Item, ItemIcon, CheckboxItem, RadioGroup, RadioItem, ItemIndicator, Shortcut, Group, GroupLabel, Separator, Sub, SubTrigger, SubContent }
