import { combobox } from '@ui-sdk/core/combobox'
import { Combobox as Root, ComboboxInput as Input, ComboboxTrigger as Trigger, ComboboxClear as Clear, ComboboxChips as Chips, ComboboxChip as Chip, ComboboxChipRemove as ChipRemove, ComboboxChipsOverflow as ChipsOverflow, ComboboxContent as Content, ComboboxEmpty as Empty, ComboboxStatus as Status, ComboboxList as List, ComboboxGroup as Group, ComboboxGroupLabel as GroupLabel, ComboboxSeparator as Separator, ComboboxItem as Item, ComboboxItemIcon as ItemIcon, ComboboxItemText as ItemText, ComboboxItemIndicator as ItemIndicator, ComboboxSelectAll as SelectAll, ComboboxCreate as Create, ComboboxArrow as Arrow, ComboboxLabel as Label, ComboboxValue as Value, ComboboxValueIcon as ValueIcon, ComboboxItems as Items } from '@ui-sdk/vue/combobox'
import theme from '../theme/combobox'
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

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('combobox.clear') }) })
}

type Parts = StyledParts<typeof theme, 'combobox', {
  root: typeof Root
  input: typeof Input
  trigger: typeof Trigger
  clear: typeof Clear
  chips: typeof Chips
  chip: typeof Chip
  chipRemove: typeof ChipRemove
  chipsOverflow: typeof ChipsOverflow
  content: typeof Content
  empty: typeof Empty
  status: typeof Status
  list: typeof List
  group: typeof Group
  groupLabel: typeof GroupLabel
  separator: typeof Separator
  item: typeof Item
  itemIcon: typeof ItemIcon
  itemText: typeof ItemText
  itemIndicator: typeof ItemIndicator
  selectAll: typeof SelectAll
  create: typeof Create
  arrow: typeof Arrow
  label: typeof Label
  value: typeof Value
  valueIcon: typeof ValueIcon
  items: typeof Items
}, {
  root: 'div'
  leading: 'span'
  leadingIcon: typeof UIcon
  leadingAvatar: typeof UAvatar
  trailingIcon: typeof UIcon
  valueText: 'span'
  chipText: 'span'
  chipRemoveIcon: typeof UIcon
  inputGroup: 'div'
  inputIcon: typeof UIcon
  itemLeadingAvatar: typeof UAvatar
  itemLeadingChip: typeof UChip
  itemWrapper: 'span'
  itemDescription: 'span'
  itemTrailing: 'span'
  selectAllIndicator: 'span'
  createIcon: typeof UIcon
}, never, {
  clear: typeof UButton
}>

const parts: Parts = styledParts('combobox', theme, {
  root: Root,
  input: Input,
  trigger: Trigger,
  clear: Clear,
  chips: Chips,
  chip: Chip,
  chipRemove: ChipRemove,
  chipsOverflow: ChipsOverflow,
  content: Content,
  empty: Empty,
  status: Status,
  list: List,
  group: Group,
  groupLabel: GroupLabel,
  separator: Separator,
  item: Item,
  itemIcon: ItemIcon,
  itemText: ItemText,
  itemIndicator: ItemIndicator,
  selectAll: SelectAll,
  create: Create,
  arrow: Arrow,
  label: Label,
  value: Value,
  valueIcon: ValueIcon,
  items: Items
}, {
  root: 'div',
  leading: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  trailingIcon: UIcon,
  valueText: 'span',
  chipText: 'span',
  chipRemoveIcon: UIcon,
  inputGroup: 'div',
  inputIcon: UIcon,
  itemLeadingAvatar: UAvatar,
  itemLeadingChip: UChip,
  itemWrapper: 'span',
  itemDescription: 'span',
  itemTrailing: 'span',
  selectAllIndicator: 'span',
  createIcon: UIcon
}, {
  variants: fieldVariants,
  direct: ['content'],
  buttons: { clear: [UButton, clearDefaults] },
  primitives: [combobox]
})

/**
 * The parts of Combobox with the classes of its theme, to arrange its DOM yourself.
 * `Combobox` renders the `div` around the input and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`, `multiple`), `ui` and `class`. Like `UCombobox`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `ComboboxClear` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render.
 */
export const Combobox: Parts['root'] = parts.root
export const ComboboxInput: Parts['input'] = parts.input
export const ComboboxTrigger: Parts['trigger'] = parts.trigger
export const ComboboxClear: Parts['clear'] = parts.clear
export const ComboboxChips: Parts['chips'] = parts.chips
export const ComboboxChip: Parts['chip'] = parts.chip
export const ComboboxChipRemove: Parts['chipRemove'] = parts.chipRemove
export const ComboboxChipsOverflow: Parts['chipsOverflow'] = parts.chipsOverflow
export const ComboboxContent: Parts['content'] = parts.content
export const ComboboxEmpty: Parts['empty'] = parts.empty
export const ComboboxStatus: Parts['status'] = parts.status
export const ComboboxList: Parts['list'] = parts.list
export const ComboboxGroup: Parts['group'] = parts.group
export const ComboboxGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const ComboboxSeparator: Parts['separator'] = parts.separator
export const ComboboxItem: Parts['item'] = parts.item
export const ComboboxItemIcon: Parts['itemIcon'] = parts.itemIcon
export const ComboboxItemText: Parts['itemText'] = parts.itemText
export const ComboboxItemIndicator: Parts['itemIndicator'] = parts.itemIndicator
export const ComboboxSelectAll: Parts['selectAll'] = parts.selectAll
export const ComboboxCreate: Parts['create'] = parts.create
export const ComboboxArrow: Parts['arrow'] = parts.arrow
export const ComboboxLeading: Parts['leading'] = parts.leading
export const ComboboxLeadingIcon: Parts['leadingIcon'] = parts.leadingIcon
export const ComboboxLeadingAvatar: Parts['leadingAvatar'] = parts.leadingAvatar
export const ComboboxTrailingIcon: Parts['trailingIcon'] = parts.trailingIcon
export const ComboboxValueText: Parts['valueText'] = parts.valueText
export const ComboboxChipText: Parts['chipText'] = parts.chipText
export const ComboboxChipRemoveIcon: Parts['chipRemoveIcon'] = parts.chipRemoveIcon
export const ComboboxInputGroup: Parts['inputGroup'] = parts.inputGroup
export const ComboboxInputIcon: Parts['inputIcon'] = parts.inputIcon
export const ComboboxItemLeadingAvatar: Parts['itemLeadingAvatar'] = parts.itemLeadingAvatar
export const ComboboxItemLeadingChip: Parts['itemLeadingChip'] = parts.itemLeadingChip
export const ComboboxItemWrapper: Parts['itemWrapper'] = parts.itemWrapper
export const ComboboxItemDescription: Parts['itemDescription'] = parts.itemDescription
export const ComboboxItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const ComboboxSelectAllIndicator: Parts['selectAllIndicator'] = parts.selectAllIndicator
export const ComboboxCreateIcon: Parts['createIcon'] = parts.createIcon
export const ComboboxLabel: Parts['label'] = parts.label
export const ComboboxValue: Parts['value'] = parts.value
export const ComboboxValueIcon: Parts['valueIcon'] = parts.valueIcon
export const ComboboxItems: Parts['items'] = parts.items

/** Gives the parts below the calling component the classes of the Combobox theme, for a component of your own around them. */
export const useComboboxParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Input: typeof Input
  Trigger: typeof Trigger
  Clear: typeof Clear
  Chips: typeof Chips
  Chip: typeof Chip
  ChipRemove: typeof ChipRemove
  ChipsOverflow: typeof ChipsOverflow
  Content: typeof Content
  Empty: typeof Empty
  Status: typeof Status
  List: typeof List
  Group: typeof Group
  GroupLabel: typeof GroupLabel
  Separator: typeof Separator
  Item: typeof Item
  ItemIcon: typeof ItemIcon
  ItemText: typeof ItemText
  ItemIndicator: typeof ItemIndicator
  SelectAll: typeof SelectAll
  Create: typeof Create
  Arrow: typeof Arrow
  Label: typeof Label
  Value: typeof Value
  ValueIcon: typeof ValueIcon
  Items: typeof Items
} = { Root, Input, Trigger, Clear, Chips, Chip, ChipRemove, ChipsOverflow, Content, Empty, Status, List, Group, GroupLabel, Separator, Item, ItemIcon, ItemText, ItemIndicator, SelectAll, Create, Arrow, Label, Value, ValueIcon, Items }
