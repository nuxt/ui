import { autocomplete } from '@ui-sdk/core/autocomplete'
import { Autocomplete as Root, AutocompleteInput as Input, AutocompleteTrigger as Trigger, AutocompleteClear as Clear, AutocompleteContent as Content, AutocompleteEmpty as Empty, AutocompleteStatus as Status, AutocompleteList as List, AutocompleteGroup as Group, AutocompleteGroupLabel as GroupLabel, AutocompleteSeparator as Separator, AutocompleteItem as Item, AutocompleteItemIcon as ItemIcon, AutocompleteItemText as ItemText, AutocompleteArrow as Arrow, AutocompleteLabel as Label, AutocompleteItems as Items } from '@ui-sdk/vue/autocomplete'
import theme from '../theme/autocomplete'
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

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('autocomplete.clear') }) })
}

type Parts = StyledParts<typeof theme, 'autocomplete', {
  root: typeof Root
  input: typeof Input
  trigger: typeof Trigger
  clear: typeof Clear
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
  arrow: typeof Arrow
  label: typeof Label
  items: typeof Items
}, {
  root: 'div'
  leading: 'span'
  leadingIcon: typeof UIcon
  leadingAvatar: typeof UAvatar
  trailingIcon: typeof UIcon
  itemLeadingAvatar: typeof UAvatar
  itemLeadingChip: typeof UChip
  itemWrapper: 'span'
  itemDescription: 'span'
  itemTrailing: 'span'
}, never, {
  clear: typeof UButton
}>

const parts: Parts = styledParts('autocomplete', theme, {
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
  arrow: Arrow,
  label: Label,
  items: Items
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
  buttons: { clear: [UButton, clearDefaults] },
  primitives: [autocomplete]
})

/**
 * The parts of Autocomplete with the classes of its theme, to arrange its DOM yourself.
 * `Autocomplete` renders the `div` around the input and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `UAutocomplete`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * Each part is UI SDK's, with the same props, slots and events. `AutocompleteClear` is a Button and takes its props.
 * With a `#render` slot it is bound to what you render.
 */
export const Autocomplete: Parts['root'] = parts.root
export const AutocompleteInput: Parts['input'] = parts.input
export const AutocompleteTrigger: Parts['trigger'] = parts.trigger
export const AutocompleteClear: Parts['clear'] = parts.clear
export const AutocompleteContent: Parts['content'] = parts.content
export const AutocompleteEmpty: Parts['empty'] = parts.empty
export const AutocompleteStatus: Parts['status'] = parts.status
export const AutocompleteList: Parts['list'] = parts.list
export const AutocompleteGroup: Parts['group'] = parts.group
export const AutocompleteGroupLabel: Parts['groupLabel'] = parts.groupLabel
export const AutocompleteSeparator: Parts['separator'] = parts.separator
export const AutocompleteItem: Parts['item'] = parts.item
export const AutocompleteItemIcon: Parts['itemIcon'] = parts.itemIcon
export const AutocompleteItemText: Parts['itemText'] = parts.itemText
export const AutocompleteArrow: Parts['arrow'] = parts.arrow
export const AutocompleteLeading: Parts['leading'] = parts.leading
export const AutocompleteLeadingIcon: Parts['leadingIcon'] = parts.leadingIcon
export const AutocompleteLeadingAvatar: Parts['leadingAvatar'] = parts.leadingAvatar
export const AutocompleteTrailingIcon: Parts['trailingIcon'] = parts.trailingIcon
export const AutocompleteItemLeadingAvatar: Parts['itemLeadingAvatar'] = parts.itemLeadingAvatar
export const AutocompleteItemLeadingChip: Parts['itemLeadingChip'] = parts.itemLeadingChip
export const AutocompleteItemWrapper: Parts['itemWrapper'] = parts.itemWrapper
export const AutocompleteItemDescription: Parts['itemDescription'] = parts.itemDescription
export const AutocompleteItemTrailing: Parts['itemTrailing'] = parts.itemTrailing
export const AutocompleteLabel: Parts['label'] = parts.label
export const AutocompleteItems: Parts['items'] = parts.items

/** Gives the parts below the calling component the classes of the Autocomplete theme, for a component of your own around them. */
export const useAutocompleteParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Input: typeof Input
  Trigger: typeof Trigger
  Clear: typeof Clear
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
  Arrow: typeof Arrow
  Label: typeof Label
  Items: typeof Items
} = { Root, Input, Trigger, Clear, Content, Empty, Status, List, Group, GroupLabel, Separator, Item, ItemIcon, ItemText, Arrow, Label, Items }
