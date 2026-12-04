import { Select as Root, SelectTrigger as Trigger, SelectValue as Value, SelectValueIcon as ValueIcon, SelectClear as Clear, SelectContent as Content, SelectInput as Input, SelectEmpty as Empty, SelectList as List, SelectStatus as Status, SelectSelectAll as SelectAll, SelectGroup as Group, SelectGroupLabel as GroupLabel, SelectSeparator as Separator, SelectItem as Item, SelectItemIcon as ItemIcon, SelectItemText as ItemText, SelectItemIndicator as ItemIndicator, SelectArrow as Arrow } from '@ui-sdk/vue/select'
import theme from '../theme/select'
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

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('select.clear') }) })
}

/**
 * The parts of Select with the classes of its theme, to arrange its DOM yourself.
 * `SelectRoot` renders the `div` around the trigger and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `USelect`, it takes its size,
 * its error color and its highlight from the Field and the FieldGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `SelectClear` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render.
 */
export const {
  root: SelectRoot,
  trigger: SelectTrigger,
  value: SelectValue,
  valueIcon: SelectValueIcon,
  clear: SelectClear,
  content: SelectContent,
  input: SelectInput,
  empty: SelectEmpty,
  list: SelectList,
  status: SelectStatus,
  selectAll: SelectSelectAll,
  group: SelectGroup,
  groupLabel: SelectGroupLabel,
  separator: SelectSeparator,
  item: SelectItem,
  itemIcon: SelectItemIcon,
  itemText: SelectItemText,
  itemIndicator: SelectItemIndicator,
  arrow: SelectArrow,
  leading: SelectLeading,
  leadingIcon: SelectLeadingIcon,
  leadingAvatar: SelectLeadingAvatar,
  trailing: SelectTrailing,
  trailingIcon: SelectTrailingIcon,
  inputGroup: SelectInputGroup,
  inputIcon: SelectInputIcon,
  selectAllIndicator: SelectSelectAllIndicator,
  itemLeadingAvatar: SelectItemLeadingAvatar,
  itemLeadingChip: SelectItemLeadingChip,
  itemWrapper: SelectItemWrapper,
  itemDescription: SelectItemDescription,
  itemTrailing: SelectItemTrailing
} = styledParts('select', theme, {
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
  arrow: Arrow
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
  buttons: { clear: [UButton, clearDefaults] }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Trigger, Value, ValueIcon, Clear, Content, Input, Empty, List, Status, SelectAll, Group, GroupLabel, Separator, Item, ItemIcon, ItemText, ItemIndicator, Arrow }
