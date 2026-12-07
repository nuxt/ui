import { Autocomplete as Root, AutocompleteInput as Input, AutocompleteTrigger as Trigger, AutocompleteClear as Clear, AutocompleteContent as Content, AutocompleteEmpty as Empty, AutocompleteStatus as Status, AutocompleteList as List, AutocompleteGroup as Group, AutocompleteGroupLabel as GroupLabel, AutocompleteSeparator as Separator, AutocompleteItem as Item, AutocompleteItemIcon as ItemIcon, AutocompleteItemText as ItemText, AutocompleteArrow as Arrow } from '@ui-sdk/vue/autocomplete'
import theme from '../theme/autocomplete'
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

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('autocomplete.clear') }) })
}

/**
 * The parts of Autocomplete with the classes of its theme, to arrange its DOM yourself.
 * `AutocompleteRoot` renders the `div` around the input and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `UAutocomplete`, it takes
 * its size, its error color and its highlight from the Field and the FieldGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `AutocompleteClear` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render.
 */
export const {
  root: AutocompleteRoot,
  input: AutocompleteInput,
  trigger: AutocompleteTrigger,
  clear: AutocompleteClear,
  content: AutocompleteContent,
  empty: AutocompleteEmpty,
  status: AutocompleteStatus,
  list: AutocompleteList,
  group: AutocompleteGroup,
  groupLabel: AutocompleteGroupLabel,
  separator: AutocompleteSeparator,
  item: AutocompleteItem,
  itemIcon: AutocompleteItemIcon,
  itemText: AutocompleteItemText,
  arrow: AutocompleteArrow,
  leading: AutocompleteLeading,
  leadingIcon: AutocompleteLeadingIcon,
  leadingAvatar: AutocompleteLeadingAvatar,
  trailingIcon: AutocompleteTrailingIcon,
  itemLeadingAvatar: AutocompleteItemLeadingAvatar,
  itemLeadingChip: AutocompleteItemLeadingChip,
  itemWrapper: AutocompleteItemWrapper,
  itemDescription: AutocompleteItemDescription,
  itemTrailing: AutocompleteItemTrailing
} = styledParts('autocomplete', theme, {
  root: Root,
  input: Input,
  trigger: Trigger,
  clear: Clear,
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
  arrow: Arrow
}, {
  root: 'div',
  leading: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  trailingIcon: UIcon,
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
export const unstyled = { Root, Input, Trigger, Clear, Content, Empty, Status, List, Group, GroupLabel, Separator, Item, ItemIcon, ItemText, Arrow }
