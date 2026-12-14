import { select } from '@ui-sdk/core/select'
import { Select as Root, SelectTrigger as Trigger, SelectValue as Value, SelectValueIcon as ValueIcon, SelectClear as Clear, SelectContent as Content, SelectInput as Input, SelectEmpty as Empty, SelectList as List, SelectStatus as Status, SelectSelectAll as SelectAll, SelectGroup as Group, SelectGroupLabel as GroupLabel, SelectSeparator as Separator, SelectItem as Item, SelectItemIcon as ItemIcon, SelectItemText as ItemText, SelectItemIndicator as ItemIndicator, SelectArrow as Arrow, SelectLabel as Label, SelectScrollUpArrow as ScrollUpArrow, SelectScrollDownArrow as ScrollDownArrow, SelectItems as Items } from '@ui-sdk/vue/select'
import theme from '../theme/select'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UChip from '../components/Chip.vue'
import UIcon from '../components/Icon.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The clear button of a field: a neutral ghost button of its size with the close icon, named for screen readers unless it has a label
const clearDefaults: ButtonDefaults = (slots, attrs, variants) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('select.clear') }) })
}

type Parts = StyledParts<typeof theme, 'select', {
  root: typeof Root
  trigger: typeof Trigger
  value: typeof Value
  valueIcon: typeof ValueIcon
  clear: typeof Clear
  content: typeof Content
  input: typeof Input
  empty: typeof Empty
  list: typeof List
  status: typeof Status
  selectAll: typeof SelectAll
  group: typeof Group
  groupLabel: typeof GroupLabel
  separator: typeof Separator
  item: typeof Item
  itemIcon: typeof ItemIcon
  itemText: typeof ItemText
  itemIndicator: typeof ItemIndicator
  arrow: typeof Arrow
  label: typeof Label
  scrollUpArrow: typeof ScrollUpArrow
  scrollDownArrow: typeof ScrollDownArrow
  items: typeof Items
}, {
  root: 'div'
  leading: 'span'
  leadingIcon: typeof UIcon
  leadingAvatar: typeof UAvatar
  trailing: 'span'
  trailingIcon: typeof UIcon
  inputGroup: 'div'
  inputIcon: typeof UIcon
  selectAllIndicator: 'span'
  itemLeadingAvatar: typeof UAvatar
  itemLeadingChip: typeof UChip
  itemWrapper: 'span'
  itemDescription: 'span'
  itemTrailing: 'span'
}, never, {
  clear: typeof UButton
}>

const parts: Parts = styledParts('select', theme, {
  root: Root,
  trigger: Trigger,
  value: Value,
  valueIcon: ValueIcon,
  clear: Clear,
  content: Content,
  input: Input,
  empty: Empty,
  list: List,
  status: Status,
  selectAll: SelectAll,
  group: Group,
  groupLabel: GroupLabel,
  separator: Separator,
  item: Item,
  itemIcon: ItemIcon,
  itemText: ItemText,
  itemIndicator: ItemIndicator,
  arrow: Arrow,
  label: Label,
  scrollUpArrow: ScrollUpArrow,
  scrollDownArrow: ScrollDownArrow,
  items: Items
}, {
  root: 'div',
  leading: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  trailing: 'span',
  trailingIcon: UIcon,
  inputGroup: 'div',
  inputIcon: UIcon,
  selectAllIndicator: 'span',
  itemLeadingAvatar: UAvatar,
  itemLeadingChip: UChip,
  itemWrapper: 'span',
  itemDescription: 'span',
  itemTrailing: 'span'
}, {
  variants: fieldVariants,
  direct: ['content'],
  buttons: { clear: [UButton, clearDefaults] },
  primitives: [select]
})

/**
 * The parts of Select with the classes of its theme, to arrange its DOM yourself.
 * `Select` renders the `div` around the trigger and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `USelect`, it takes its size,
 * its error color and its highlight from the Field and the ButtonGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `SelectClear` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render.
 */
export const Select: Parts['root'] = parts.root
export const SelectTrigger: Parts['trigger'] = parts.trigger
export const SelectValue: Parts['value'] = parts.value
export const SelectValueIcon: Parts['valueIcon'] = parts.valueIcon
export const SelectClear: Parts['clear'] = parts.clear
export const SelectContent: Parts['content'] = parts.content
export const SelectInput: Parts['input'] = parts.input
export const SelectEmpty: Parts['empty'] = parts.empty
export const SelectList: Parts['list'] = parts.list
export const SelectStatus: Parts['status'] = parts.status
export const SelectSelectAll: Parts['selectAll'] = parts.selectAll
export const SelectGroup: Parts['group'] = parts.group
export const SelectGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const SelectSeparator: Parts['separator'] = parts.separator
export const SelectItem: Parts['item'] = parts.item
export const SelectItemIcon: Parts['itemIcon'] = parts.itemIcon
export const SelectItemText: Parts['itemText'] = parts.itemText
export const SelectItemIndicator: Parts['itemIndicator'] = parts.itemIndicator
export const SelectArrow: Parts['arrow'] = parts.arrow
export const SelectLeading: Parts['leading'] = parts.leading
export const SelectLeadingIcon: Parts['leadingIcon'] = parts.leadingIcon
export const SelectLeadingAvatar: Parts['leadingAvatar'] = parts.leadingAvatar
export const SelectTrailing: Parts['trailing'] = parts.trailing
export const SelectTrailingIcon: Parts['trailingIcon'] = parts.trailingIcon
export const SelectInputGroup: Parts['inputGroup'] = parts.inputGroup
export const SelectInputIcon: Parts['inputIcon'] = parts.inputIcon
export const SelectSelectAllIndicator: Parts['selectAllIndicator'] = parts.selectAllIndicator
export const SelectItemLeadingAvatar: Parts['itemLeadingAvatar'] = parts.itemLeadingAvatar
export const SelectItemLeadingChip: Parts['itemLeadingChip'] = parts.itemLeadingChip
export const SelectItemWrapper: Parts['itemWrapper'] = parts.itemWrapper
export const SelectItemDescription: Parts['itemDescription'] = parts.itemDescription
export const SelectItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const SelectLabel: Parts['label'] = parts.label
export const SelectScrollUpArrow: Parts['scrollUpArrow'] = parts.scrollUpArrow
export const SelectScrollDownArrow: Parts['scrollDownArrow'] = parts.scrollDownArrow
export const SelectItems: Parts['items'] = parts.items

/** Gives the parts below the calling component the classes of the Select theme, for a component of your own around them. */
export const useSelectParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Value: typeof Value
  ValueIcon: typeof ValueIcon
  Clear: typeof Clear
  Content: typeof Content
  Input: typeof Input
  Empty: typeof Empty
  List: typeof List
  Status: typeof Status
  SelectAll: typeof SelectAll
  Group: typeof Group
  GroupLabel: typeof GroupLabel
  Separator: typeof Separator
  Item: typeof Item
  ItemIcon: typeof ItemIcon
  ItemText: typeof ItemText
  ItemIndicator: typeof ItemIndicator
  Arrow: typeof Arrow
  Label: typeof Label
  ScrollUpArrow: typeof ScrollUpArrow
  ScrollDownArrow: typeof ScrollDownArrow
  Items: typeof Items
} = { Root, Trigger, Value, ValueIcon, Clear, Content, Input, Empty, List, Status, SelectAll, Group, GroupLabel, Separator, Item, ItemIcon, ItemText, ItemIndicator, Arrow, Label, ScrollUpArrow, ScrollDownArrow, Items }
