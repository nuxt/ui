import { Combobox as Root, ComboboxInput as Input, ComboboxTrigger as Trigger, ComboboxClear as Clear, ComboboxChips as Chips, ComboboxChip as Chip, ComboboxChipRemove as ChipRemove, ComboboxChipsOverflow as ChipsOverflow, ComboboxContent as Content, ComboboxEmpty as Empty, ComboboxStatus as Status, ComboboxList as List, ComboboxGroup as Group, ComboboxGroupLabel as GroupLabel, ComboboxSeparator as Separator, ComboboxItem as Item, ComboboxItemIcon as ItemIcon, ComboboxItemText as ItemText, ComboboxItemIndicator as ItemIndicator, ComboboxSelectAll as SelectAll, ComboboxCreate as Create, ComboboxArrow as Arrow } from '@ui-sdk/vue/combobox'
import theme from '../theme/combobox'
import UAvatar from '../components/Avatar.vue'
import UButton from '../components/Button.vue'
import UChip from '../components/Chip.vue'
import UIcon from '../components/Icon.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults } from '../utils/parts'

// The clear button of a field: a neutral ghost button of its size with the close icon, named for screen readers unless it has a label
const clearDefaults: ButtonDefaults = (slots, attrs, variants) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('combobox.clear') }) })
}

/**
 * The parts of Combobox with the classes of its theme, to arrange its DOM yourself.
 * `ComboboxRoot` renders the `div` around the input and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`, `multiple`), `ui` and `class`. Like `UCombobox`, it takes
 * its size, its error color and its highlight from the Field and the FieldGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `ComboboxClear` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render.
 */
export const {
  root: ComboboxRoot,
  input: ComboboxInput,
  trigger: ComboboxTrigger,
  clear: ComboboxClear,
  chips: ComboboxChips,
  chip: ComboboxChip,
  chipRemove: ComboboxChipRemove,
  chipsOverflow: ComboboxChipsOverflow,
  content: ComboboxContent,
  empty: ComboboxEmpty,
  status: ComboboxStatus,
  list: ComboboxList,
  group: ComboboxGroup,
  groupLabel: ComboboxGroupLabel,
  separator: ComboboxSeparator,
  item: ComboboxItem,
  itemIcon: ComboboxItemIcon,
  itemText: ComboboxItemText,
  itemIndicator: ComboboxItemIndicator,
  selectAll: ComboboxSelectAll,
  create: ComboboxCreate,
  arrow: ComboboxArrow,
  leading: ComboboxLeading,
  leadingIcon: ComboboxLeadingIcon,
  leadingAvatar: ComboboxLeadingAvatar,
  leadingChip: ComboboxLeadingChip,
  trailingIcon: ComboboxTrailingIcon,
  value: ComboboxValue,
  chipText: ComboboxChipText,
  chipRemoveIcon: ComboboxChipRemoveIcon,
  inputGroup: ComboboxInputGroup,
  inputIcon: ComboboxInputIcon,
  itemLeadingAvatar: ComboboxItemLeadingAvatar,
  itemLeadingChip: ComboboxItemLeadingChip,
  itemWrapper: ComboboxItemWrapper,
  itemDescription: ComboboxItemDescription,
  itemTrailing: ComboboxItemTrailing,
  selectAllIcon: ComboboxSelectAllIcon,
  createIcon: ComboboxCreateIcon
} = styledParts('combobox', theme, {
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
  arrow: Arrow
}, {
  root: 'div',
  leading: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  leadingChip: UChip,
  trailingIcon: UIcon,
  value: 'span',
  chipText: 'span',
  chipRemoveIcon: UIcon,
  inputGroup: 'div',
  inputIcon: UIcon,
  itemLeadingAvatar: UAvatar,
  itemLeadingChip: UChip,
  itemWrapper: 'span',
  itemDescription: 'span',
  itemTrailing: 'span',
  selectAllIcon: UIcon,
  createIcon: UIcon
}, {
  variants: fieldVariants,
  direct: ['content'],
  buttons: { clear: [UButton, clearDefaults] }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Input, Trigger, Clear, Chips, Chip, ChipRemove, ChipsOverflow, Content, Empty, Status, List, Group, GroupLabel, Separator, Item, ItemIcon, ItemText, ItemIndicator, SelectAll, Create, Arrow }
