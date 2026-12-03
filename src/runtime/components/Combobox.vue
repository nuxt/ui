<script lang="ts">
import type { ComputedRef, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, DismissAttemptDetails, TextChangeDetails } from '@ui-sdk/core'
import type { ListFilter, ListAnnouncement, ListHighlightDetails, MatchSegment, ComboboxContentProps, ComboboxController, ComboboxValueChangeReason, ComboboxOpenChangeReason, ComboboxQueryChangeReason, ComboboxDismissReason } from '@ui-sdk/vue/combobox'
import theme from '../theme/combobox'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { AvatarProps } from './Avatar.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { InputProps } from './Input.vue'
import type { ModelModifiers, ApplyModifiers } from '../types/input'
import type { InputHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Combobox = ComponentConfig<typeof theme, AppConfig, 'combobox'>

/**
 * An item of the list: UI SDK's `ListItem`, with the fields Nuxt UI renders.
 */
interface ComboboxItemBase<V = string> {
  type?: 'item'
  /** Identifies the item and is what choosing it reports. A string, or any value with `itemToValue`. */
  value: V
  /** The text shown, matched by the input's text, and written in the input once chosen. */
  label: string
  /** More words the input's text matches, like `['team']` for a plan called Pro. */
  keywords?: string[]
  disabled?: boolean
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps
  chip?: ChipProps
  class?: any
  ui?: Partial<Pick<Combobox['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemLeadingChip' | 'itemWrapper' | 'itemText' | 'itemDescription' | 'itemTrailing' | 'itemIndicator' | 'chip' | 'chipText' | 'chipRemove' | 'chipRemoveIcon'>>
}

/**
 * An item with the custom fields `TMeta` adds, like `ComboboxItemObject<string, { email: string }>`.
 * They reach the item slots typed.
 */
export type ComboboxItemObject<V = string, TMeta extends object = {}> = ComboboxItemBase<V> & TMeta

export interface ComboboxGroup<V = string, TMeta extends object = {}> {
  type: 'group'
  /** The heading of the group, which names it. */
  label?: string
  items: (ComboboxItemObject<V, TMeta> | (V & string))[]
  /** With `multiple`, display an option that selects every item of the group. */
  selectAll?: boolean
  class?: any
  ui?: Partial<Pick<Combobox['slots'], 'group' | 'groupLabel'>>
}

export interface ComboboxSeparator {
  type: 'separator'
  class?: any
}

/**
 * UI SDK's `ListData` entry: a string, an item, a group or a separator.
 */
export type ComboboxItem<V = string, TMeta extends object = {}> = (V & string) | ComboboxItemObject<V, TMeta> | ComboboxGroup<V, TMeta> | ComboboxSeparator

type EntryItem<I> = I extends { type: 'group', items: readonly (infer G)[] } ? G : I extends { type: 'separator' } ? never : I
type EntryValue<I> = I extends string ? I : I extends { value: infer V } ? V : never
export type ComboboxItemValue<T extends readonly unknown[]> = EntryValue<EntryItem<T[number]>>
export type ComboboxModelValue<T extends readonly unknown[], M extends boolean = false> = M extends true ? ComboboxItemValue<T>[] : ComboboxItemValue<T> | null
// In the slots a string item is an object too, `{ value, label }`
type ToObject<I> = I extends string ? ComboboxItemObject<I> : I
type ItemOf<T extends readonly unknown[]> = ToObject<EntryItem<T[number]>>

/**
 * The clear button, a part of the combobox styled by its theme.
 */
export interface ComboboxClearProps {
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** The accessible name of the button. */
  label?: string
  /** Whether the button stays in the page while there's nothing to clear. */
  keepMounted?: boolean
  class?: any
}

/**
 * The create option, a part of the combobox styled by its theme.
 */
export interface ComboboxCreateProps {
  /**
   * How many characters the text needs before the option shows.
   * @defaultValue 1
   */
  minLength?: number
  /**
   * Where the option sits in the list.
   * @defaultValue 'bottom'
   */
  position?: 'top' | 'bottom'
  class?: any
}

/**
 * The input, when it sits in the content.
 */
export interface ComboboxInputProps {
  placeholder?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** The accessible name of the input. */
  label?: string
  class?: any
}

export interface ComboboxProps<T extends readonly ComboboxItem<any>[] = ComboboxItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends UseComponentIconsProps, /** @vue-ignore */ Omit<InputHTMLAttributes, 'disabled' | 'name' | 'placeholder' | 'autofocus' | 'required' | 'form' | 'size'> {
  id?: string
  /** The items as UI SDK's `ListData`: strings, items, `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T
  /** The controlled value of the Combobox. Can be bound with `v-model`. `null` selects nothing. */
  modelValue?: ApplyModifiers<ComboboxModelValue<T, M>, Mod>
  /** The value of the Combobox when initially rendered, and after a form reset. */
  defaultValue?: ApplyModifiers<ComboboxModelValue<T, M>, Mod>
  modelModifiers?: Mod
  /** Whether several items can be selected. The value is then a list shown as chips, the list stays open as items toggle, and the input empties after each choice. */
  multiple?: M & boolean
  /** With `multiple`, how many items can be selected. Once reached, the other items are disabled. */
  maxSelected?: number
  /** Whether the list is open. Can be bound with `v-model:open`. */
  open?: boolean
  /** Whether the list starts open, when uncontrolled. */
  defaultOpen?: boolean
  /** The input's text, which filters the list. Can be bound with `v-model:query`. Choosing an item sets it to the item's label, or empties it with `multiple`. */
  query?: string
  /** The input's text at first, when uncontrolled. Defaults to the selected item's label. */
  defaultQuery?: string
  /**
   * How typing narrows the list: `'contains'`, `'startsWith'`, a function of the item and the text, whose numeric result
   * also sorts the items, or `false` to keep every item, for results a server already filtered.
   * @defaultValue 'contains'
   */
  filter?: ListFilter<ComboboxItemValue<T>>
  /** Items shown instead of `items` while the input is empty, like recent choices or suggestions. */
  emptyItems?: T
  /**
   * Whether results are loading or failed. Sets `aria-busy` on the list while loading.
   * @defaultValue 'idle'
   */
  status?: 'idle' | 'loading' | 'error'
  /** What screen readers hear after typing pauses, when the `status` slot isn't used, and when a chip is removed. Return `null` for nothing. */
  announcement?: (change: ListAnnouncement) => string | null | undefined
  /**
   * What screen readers hear once the create option has been pending for a second.
   * @defaultValue t('combobox.loading')
   */
  pendingAnnouncement?: string
  /** The string an item's value submits as and is identified by, for object values. */
  itemToValue?: (value: ComboboxItemValue<T>) => string
  /** The text a value shows, for values whose item isn't in `items`, like async results. */
  itemToLabel?: (value: ComboboxItemValue<T>) => string
  /** Whether an item's value is the selected value, for object values that aren't the same object. */
  isItemEqualToValue?: (itemValue: ComboboxItemValue<T>, value: ComboboxItemValue<T>) => boolean
  /**
   * Whether the first matching item is highlighted while typing, so Enter chooses it. `'always'` also highlights the
   * selected item, or the first, when the list opens. `'selected'` highlights only the selected item when the list opens.
   * @defaultValue false
   */
  autoHighlight?: boolean | 'always' | 'selected'
  /**
   * With `multiple`, whether the input keeps its text after an item is chosen.
   * @defaultValue false
   */
  keepQuery?: boolean
  /**
   * Whether text that matches no item becomes the value, when Enter is pressed with nothing highlighted, or, without
   * `multiple`, when the list closes. The value is the text itself.
   * @defaultValue false
   */
  allowCustomValue?: boolean
  /**
   * Whether arrow keys wrap from the last item to the first.
   * @defaultValue true
   */
  loop?: boolean
  /**
   * `false`: the page stays usable while the list is open. `'pointer'`: an outside press only closes the list.
   * `true`: also locks scroll and makes the rest of the page inert.
   * @defaultValue false
   */
  modal?: boolean | 'pointer'
  /**
   * How the list presents. `'sheet'` slides it up from the bottom of the screen with the input in its header,
   * `'auto'` does that on small touch screens.
   * @defaultValue 'popover'
   */
  presentation?: 'popover' | 'sheet' | 'auto'
  /**
   * Whether Escape, an outside press, focus leaving and a swipe can close the list.
   * @defaultValue true
   */
  dismissible?: boolean
  disabled?: boolean
  /** Keeps the combobox focusable and its value submitted, but stops changes. */
  readOnly?: boolean
  required?: boolean
  name?: string
  /** The id of a form to belong to, when the combobox isn't inside that form. */
  form?: string
  /** Opens, closes, reads and sets the combobox from anywhere. Create one with `createComboboxController()`. */
  controller?: ComboboxController<any, any>
  /** Logs every state change with its reason to the console, in development. */
  debug?: boolean
  /** Renders the list into this element instead of in place. */
  container?: Element | DocumentFragment | null
  /**
   * The content of the list. It is anchored to the box.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: Omit<ComboboxContentProps, 'container'>
  /**
   * Display an arrow alongside the list.
   * @defaultValue false
   */
  arrow?: boolean
  /** The placeholder text when the input is empty. With `inputInContent`, the text of the trigger while nothing is selected. */
  placeholder?: string
  /**
   * Display a clear button in place of the trigger while there is a value or a text to clear.
   * Can be an object: `{ icon, label, keepMounted, class }`.
   * @defaultValue false
   */
  clear?: boolean | ComboboxClearProps
  /**
   * The icon displayed in the clear button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  clearIcon?: IconProps['name']
  /**
   * Display an option that creates an item from the input's text, while it matches no item's label exactly.
   * Can be an object: `{ minLength, position, class }`.
   * @defaultValue false
   */
  create?: boolean | ComboboxCreateProps
  /**
   * Runs with the input's text when the create option is chosen. It doesn't change the value by itself.
   * Return a Promise to mark the option pending until it settles. Also `@create`.
   */
  onCreate?: (query: string) => unknown
  /**
   * With `multiple`, display an option at the top of the list that selects every matching item.
   * @defaultValue false
   */
  selectAll?: boolean
  /**
   * With `multiple`, keep the chips on one line and count the ones that don't fit.
   * @defaultValue false
   */
  chipsOverflow?: boolean
  /**
   * Show the icon of the selected item in the leading, without `multiple`.
   * @defaultValue false
   */
  valueIcon?: boolean
  /**
   * Render a button that shows the value, and the input inside the list. Can be an object to pass props to the input.
   * `{ placeholder: t('combobox.filterPlaceholder') }`{lang="ts-type"}
   * @defaultValue false
   */
  inputInContent?: boolean | ComboboxInputProps
  /**
   * Render only the rows in view, for large lists. Rows share one height and groups are flattened.
   * @defaultValue false
   */
  virtualize?: boolean | {
    /**
     * Number of rows rendered past each edge.
     * @defaultValue 4
     */
    overscan?: number
    /**
     * Height of each row, in pixels. Defaults to the item height of the `size`.
     */
    rowSize?: number
  }
  /**
   * @defaultValue 'primary'
   */
  color?: Combobox['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: Combobox['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Combobox['variants']['size']
  /**
   * The icon displayed to open the list.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /**
   * The icon displayed when an item is selected.
   * @defaultValue appConfig.ui.icons.check
   * @IconifyIcon
   */
  selectedIcon?: IconProps['name']
  /**
   * The icon displayed to remove a chip, with `multiple`.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  removeIcon?: IconProps['name']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  class?: any
  ui?: Combobox['slots']
}

export interface ComboboxEmits<T extends readonly ComboboxItem<any>[], M extends boolean, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> {
  'update:modelValue': [value: ApplyModifiers<ComboboxModelValue<T, M>, Mod>]
  'update:open': [value: boolean]
  'update:query': [value: string]
  /** Runs before `update:modelValue`. `details.reason` says why, and `details.cancel()` stops it. */
  'valueChange': [value: ComboboxModelValue<T, M>, details: ChangeDetails<ComboboxValueChangeReason>]
  'openChange': [open: boolean, details: ChangeDetails<ComboboxOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'queryChange': [query: string, details: TextChangeDetails<ComboboxQueryChangeReason>]
  'highlight': [value: ComboboxItemValue<T> | null, details: ListHighlightDetails]
  'loadMore': []
  /** Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe. */
  'dismissAttempt': [details: DismissAttemptDetails<ComboboxDismissReason>]
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

type ItemSlotProps<I> = (props: { item: I, index: number, selected: boolean, maxReached: boolean, ui: Combobox['ui'] }) => VNode[]

type BoxSlotProps<T extends readonly ComboboxItem<any>[], M extends boolean, Mod extends Omit<ModelModifiers, 'lazy'>> = (props: {
  modelValue: ApplyModifiers<ComboboxModelValue<T, M>, Mod>
  item: M extends true ? ItemOf<T>[] : ItemOf<T> | undefined
  /** The label of each selected value, in the order they were selected. */
  labels: string[]
  open: boolean
  ui: Combobox['ui']
}) => VNode[]

export interface ComboboxSlots<T extends readonly ComboboxItem<any>[] = ComboboxItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>, I = ItemOf<T>> {
  'leading'?: BoxSlotProps<T, M, Mod>
  'default'?: BoxSlotProps<T, M, Mod>
  'trailing'?: BoxSlotProps<T, M, Mod>
  'chip-text'?(props: { item: I, index: number, label: string }): VNode[]
  'chip-remove'?(props: { item: I, index: number, label: string, ui: Combobox['ui'] }): VNode[]
  'chips-overflow'?(props: { count: number, labels: string[] }): VNode[]
  'empty'?(props: { query: string, loading: boolean }): VNode[]
  'status'?(props: { status: 'idle' | 'loading' | 'error', loading: boolean, count: number }): VNode[]
  'item'?: ItemSlotProps<I>
  'item-leading'?: ItemSlotProps<I>
  'item-label'?(props: { item: I, index: number, selected: boolean, segments: MatchSegment[] }): VNode[]
  'item-description'?(props: { item: I, index: number, selected: boolean }): VNode[]
  'item-trailing'?: ItemSlotProps<I>
  'select-all'?(props: { checked: boolean, indeterminate: boolean, group?: ComboboxGroup<any> }): VNode[]
  'create'?(props: { query: string, pending: boolean, error: unknown }): VNode[]
  'content-top'?: (props?: {}) => VNode[]
  'content-bottom'?: (props?: {}) => VNode[]
}
</script>

<script setup lang="ts" generic="T extends readonly ComboboxItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { computed, onMounted, onScopeDispose, ref, toRef, useAttrs, useTemplateRef } from 'vue'
import { Combobox as ComboboxRoot, ComboboxInput, ComboboxTrigger, ComboboxClear, ComboboxValue, ComboboxChips, ComboboxChip, ComboboxChipRemove, ComboboxChipsOverflow, ComboboxContent, ComboboxEmpty, ComboboxStatus, ComboboxList, ComboboxGroup as ComboboxGroupPart, ComboboxGroupLabel, ComboboxSeparator as ComboboxSeparatorPart, ComboboxItem as ComboboxItemPart, ComboboxItemIcon, ComboboxItemText, ComboboxItemIndicator, ComboboxSelectAll, ComboboxCreate, ComboboxArrow, createComboboxController } from '@ui-sdk/vue/combobox'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFieldGroup, FieldGroupReset } from '../composables/useFieldGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { looseToNumber, omitUnsafeAttrs } from '../utils'
import { isFieldClick } from '../utils/field'
import { tv } from '../utils/tv'
import { getAvatarSize, getItemSize } from '../utils/size'
import { getEstimateSize } from '../utils/virtualizer'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

// The props UI SDK's root takes as they are. Booleans default to `undefined`: a `false` is a choice for UI SDK,
// like a controlled closed list.
const _props = withDefaults(defineProps<ComboboxProps<T, M, Mod>>(), {
  open: undefined,
  defaultOpen: undefined,
  multiple: undefined,
  loop: undefined,
  modal: undefined,
  dismissible: undefined,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
  filter: undefined,
  autoHighlight: undefined,
  keepQuery: undefined,
  allowCustomValue: undefined,
  debug: undefined,
  inputInContent: false,
  autofocusDelay: 0
})
const emits = defineEmits<ComboboxEmits<T, M, Mod>>()
const slots = defineSlots<ComboboxSlots<T, M, Mod>>()

const props = useComponentProps<ComboboxProps<T, M, Mod>>('combobox', _props, theme)
const attrs = useAttrs()

const { t } = useLocale()
const appConfig = useThemeConfig() as Combobox['AppConfig']
const overrides = useComponentOverrides((ui: Combobox['AppConfig']['ui']) => ui.combobox)

// UI SDK's root is overloaded on `multiple`, which a generic `M` can't pick: the forwarded props go untyped
const rootProps: ComputedRef<Record<string, unknown>> = useForwardProps(props, ['modelValue', 'defaultValue', 'multiple', 'maxSelected', 'open', 'defaultOpen', 'query', 'filter', 'itemToValue', 'itemToLabel', 'isItemEqualToValue', 'autoHighlight', 'keepQuery', 'allowCustomValue', 'loop', 'modal', 'presentation', 'dismissible', 'readOnly', 'required', 'form', 'debug', 'container'])

const { emitFormBlur, emitFormFocus, emitFormInput, emitFormChange, size: formFieldSize, color: formFieldColor, id, labelId, name, highlight: formFieldHighlight, disabled: formFieldDisabled, ariaAttrs } = useFormField<InputProps>(_props)
const { orientation, size: fieldGroupSize } = useFieldGroup<InputProps>(_props)
const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(computed(() => ({
  icon: props.icon,
  leading: props.leading,
  leadingIcon: props.leadingIcon,
  trailing: props.trailing,
  trailingIcon: props.trailingIcon ?? appConfig.ui.icons.chevronDown,
  loading: props.loading,
  loadingIcon: props.loadingIcon
})))

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => fieldGroupSize.value ?? formFieldSize.value ?? props.size)
// eslint-disable-next-line vue/no-dupe-keys
const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const avatarSize = computed(() => getAvatarSize(size.value))
const itemSize = computed(() => getItemSize(size.value))

// With the input in the content, the trigger is the control: a button that shows the value
const inContent = computed(() => !!props.inputInContent)
// The chips, which hold the input
const chips = computed(() => !!props.multiple && !inContent.value)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  loading: props.loading,
  highlight: highlight.value,
  trailing: isTrailing.value || !!slots.trailing,
  fieldGroup: orientation.value,
  multiple: chips.value,
  chipsOverflow: !!props.chipsOverflow,
  inputInContent: inContent.value
}))

// eslint-disable-next-line vue/no-dupe-keys
const clear = computed<ComboboxClearProps>(() => typeof props.clear === 'object' ? props.clear : {})
// eslint-disable-next-line vue/no-dupe-keys
const create = computed<ComboboxCreateProps>(() => typeof props.create === 'object' ? props.create : {})
const input = computed<ComboboxInputProps>(() => typeof props.inputInContent === 'object' ? props.inputInContent : {})

type Item = ComboboxItemObject<any>
// The state of UI SDK's `ComboboxValue`
type Selection = { value: unknown, labels: string[], label: string }
type Entry = Item | (Omit<ComboboxGroup<any>, 'items'> & { items: Item[] }) | ComboboxSeparator

// A string is its own value and label: every item is an object from here on, in the template and in the slots
function toItem(item: Item | string): Item {
  return typeof item === 'string' ? { value: item, label: item } : item
}

function toEntries(entries: readonly ComboboxItem<any>[] | undefined): Entry[] | undefined {
  return entries?.map(entry => typeof entry === 'object' && entry.type === 'group' ? { ...entry, items: entry.items.map(toItem) } : typeof entry === 'object' && entry.type === 'separator' ? entry : toItem(entry))
}

// What UI SDK hands back in the list: the same entries, the ones the input's text keeps
function visible(entries: unknown) {
  return entries as Entry[]
}

function flatten(entries: unknown) {
  return (entries as Entry[]).flatMap(entry => entry.type === 'group' ? entry.items : entry.type === 'separator' ? [] : [entry])
}

// eslint-disable-next-line vue/no-dupe-keys
const items = computed(() => toEntries(props.items) ?? [])
// eslint-disable-next-line vue/no-dupe-keys
const emptyItems = computed(() => toEntries(props.emptyItems))

// The key UI SDK identifies a value by: `itemToValue`, an object's `value` or `id`, or the value itself
function keyOf(value: any): string {
  return props.itemToValue?.(value) ?? String(value !== null && typeof value === 'object' ? value.value ?? value.id : value)
}

const itemsByKey = computed(() => new Map([...flatten(items.value), ...flatten(emptyItems.value ?? [])].map(item => [keyOf(item.value), item])))

function findItem(value: unknown): Item | undefined {
  if (props.isItemEqualToValue) {
    return [...itemsByKey.value.values()].find(item => props.isItemEqualToValue!(item.value, value as any))
  }
  return itemsByKey.value.get(keyOf(value))
}

// The item or items of the value, for the slots of the box. `any`: their type comes from `items`
function selectedOf(value: unknown): any {
  if (props.multiple) {
    return (Array.isArray(value) ? value : []).flatMap(selected => findItem(selected) ?? [])
  }
  return value === null || value === undefined ? undefined : findItem(value)
}

// With `valueIcon`, the selected item when it has something to show in the leading. UI SDK's `ComboboxValueIcon` copies
// the icon an item rendered, which a list rendered from `items` only has once it has opened.
function valueItemOf(value: unknown): Item | undefined {
  const item = props.valueIcon && !props.multiple ? selectedOf(value) : undefined
  return item?.icon || item?.avatar || item?.chip ? item : undefined
}

// Whether something sits before the input: the icon of the value, the leading icon or avatar, or the slot
function hasLeading(value: unknown) {
  return isLeading.value || !!props.avatar || !!slots.leading || !!valueItemOf(value)
}

// What the slots of the box receive. `any`: the types come from `items`, which the template can't follow
function boxOf(selection: Selection): any {
  return { modelValue: selection.value, item: selectedOf(selection.value), labels: selection.labels, open: isOpen.value, ui: ui.value }
}

// What the slots of an item receive
function itemOf(item: Item, index: number, state: { selected: boolean, maxReached: boolean }): any {
  return { item, index, selected: state.selected, maxReached: state.maxReached, ui: ui.value }
}

// A chip stands for a value, whose item may not be in `items`: a custom value, or an async result
function chipsOf(selection: Selection) {
  return (Array.isArray(selection.value) ? selection.value : []).map((value, index) => {
    const label = selection.labels[index] ?? String(value)
    return { value, label, item: findItem(value) ?? { value, label } as Item }
  })
}

// Virtualized, the way UI SDK's docs window a list: every item stays in `items`, only the rows
// in view render, each with its `index`, and `@highlight` scrolls the list to the row.
// A virtualized list renders one row per item, groups flattened.
const virtualRows = computed(() => {
  if (!props.virtualize) {
    return
  }
  const options = typeof props.virtualize === 'object' ? props.virtualize : {}
  const described = !!slots['item-description'] || flatten(items.value).some(item => item.description)
  return {
    overscan: options.overscan ?? 4,
    row: options.rowSize ?? getEstimateSize([], size.value ?? 'md', undefined, described)(0)
  }
})

const scroll = ref({ top: 0, height: 0 })

function onScroll(event: Event) {
  const el = event.currentTarget as HTMLElement
  scroll.value = { top: el.scrollTop, height: el.clientHeight }
}

function windowed(entries: unknown) {
  const rows = flatten(entries)
  const { overscan, row } = virtualRows.value!
  // Before the first scroll the list hasn't been measured, render a screen of rows
  const height = scroll.value.height || row * 10
  const start = Math.max(0, Math.floor(scroll.value.top / row) - overscan)
  const end = Math.min(rows.length, Math.ceil((scroll.value.top + height) / row) + overscan)
  return rows.slice(start, end).map((item, offset) => ({ item, index: start + offset }))
}

function onHighlight(index: number) {
  const el = listRef.value?.$el as HTMLElement | undefined
  if (!virtualRows.value || !el || index < 0) {
    return
  }
  const { row } = virtualRows.value
  const top = index * row
  if (top < el.scrollTop) {
    el.scrollTop = top
  } else if (top + row > el.scrollTop + el.clientHeight) {
    el.scrollTop = top + row - el.clientHeight
  }
}

function onValueChange(next: any, details: ChangeDetails<ComboboxValueChangeReason>) {
  emits('valueChange', next, details)
  if (details.canceled) {
    return
  }

  if (props.modelModifiers?.trim && typeof next === 'string') {
    next = next.trim()
  }
  if (props.modelModifiers?.number) {
    next = Array.isArray(next) ? next.map(looseToNumber) : looseToNumber(next)
  }
  if (props.modelModifiers?.optional && !props.modelModifiers?.nullable) {
    next ??= undefined
  }

  emits('update:modelValue', next)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value: next } }))
  emitFormChange()
  emitFormInput()
}

// Kept here for the slots of the box: UI SDK holds it while the list is uncontrolled
const opened = ref(!!props.defaultOpen)
const isOpen = computed(() => props.open ?? opened.value)

// Moves the focus to the input wherever it renders, a sheet's header included, and empties it
const ownController = createComboboxController<any, any>()
const rootController = computed(() => props.controller ?? ownController)

function onOpenChange(open: boolean, details: ChangeDetails<ComboboxOpenChangeReason>) {
  emits('openChange', open, details)
  if (details.canceled) {
    return
  }

  opened.value = open
  emits('update:open', open)

  if (!inContent.value) {
    return
  }

  // With the input in the content, UI SDK's docs wire two things by hand: the input starts empty each time the list
  // opens, `defaultQuery` covers a list that starts open, and the focus returns to the trigger once it has closed.
  // The trigger keeps no focus while the list is open, the input in the content has it
  if (open) {
    rootController.value.setQuery('')
    onFocus(new FocusEvent('focus'))
  } else {
    onBlur(new FocusEvent('blur'))
  }
}

function onOpenChangeComplete(open: boolean) {
  emits('openChangeComplete', open)

  // Unless the focus went somewhere else on purpose, like to the field an outside press hit
  const active = document.activeElement
  if (inContent.value && !open && (!active || active === document.body || rootRef.value?.contains(active))) {
    triggerRef.value?.$el?.focus()
  }
}

function onQueryChange(query: string, details: TextChangeDetails<ComboboxQueryChangeReason>) {
  emits('queryChange', query, details)
  if (details.canceled) {
    return
  }

  emits('update:query', query)

  // The matches change, a virtualized list starts over from its first row
  const el = listRef.value?.$el as HTMLElement | undefined
  if (virtualRows.value && el?.scrollTop) {
    el.scrollTop = 0
  }
}

function onFocus(event: FocusEvent) {
  emits('focus', event)
  emitFormFocus()
}

function onBlur(event: FocusEvent) {
  emits('blur', event)
  emitFormBlur()
}

// What UI SDK says out loud after typing pauses and when a chip is removed, from the locale
function announce(change: ListAnnouncement) {
  if (props.announcement) {
    return props.announcement(change)
  }
  if (change.type === 'removed') {
    return t('combobox.removed', { label: change.label })
  }
  if (change.loading) {
    return t('combobox.loading')
  }
  return change.count ? t('combobox.results', { count: change.count }) : t('combobox.noMatch', { searchTerm: change.query })
}

// `class` lands on the root, the box. The other attributes land on the control a label and an agent address:
// the input, or the trigger with the input in the content.
const controlAttrs = computed(() => ({
  ...(inContent.value && labelId.value && !attrs['aria-label'] && !attrs['aria-labelledby'] ? { 'aria-labelledby': labelId.value } : {}),
  ...omitUnsafeAttrs(attrs),
  ...ariaAttrs.value
}))

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, row?: number }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    row: { type: Number, required: false }
  }
})
const [DefineSelectAllTemplate, ReuseSelectAllTemplate] = createReusableTemplate<{ group?: any }>({
  props: {
    group: { type: Object, required: false }
  }
})
const [DefineCreateTemplate, ReuseCreateTemplate] = createReusableTemplate()
const [DefineLeadingTemplate, ReuseLeadingTemplate] = createReusableTemplate<{ selection: Selection, item?: Item }>({
  props: {
    selection: { type: Object, required: true },
    item: { type: Object, required: false }
  }
})

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const triggerRef = useTemplateRef('triggerRef')
const listRef = useTemplateRef('listRef')

// The list is as wide as the box and opens against it, whatever the box holds
const contentProps = toRef(() => defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8, anchor: rootRef.value }) as ComboboxContentProps)

// The box looks like the input, so a click on its padding, on an icon or on plain leading content goes to the input.
// A chip or a control in there keeps its own click, and so does the list, which renders inside the box.
function onRootClick(event: MouseEvent) {
  if (!inContent.value && !(event.target as HTMLElement).closest('[data-slot="combobox-content"]') && isFieldClick(event)) {
    rootController.value.focus()
  }
}

let autofocusTimeoutId: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  autofocusTimeoutId = setTimeout(() => {
    if (props.autofocus && inContent.value) {
      triggerRef.value?.$el?.focus({ focusVisible: true })
    } else if (props.autofocus) {
      rootController.value.focus()
    }
  }, props.autofocusDelay)
})
onScopeDispose(() => clearTimeout(autofocusTimeoutId))

defineExpose({
  // The input moves into the header of a sheet while one is open, so it is looked up
  inputRef: toRef(() => rootRef.value?.querySelector<HTMLInputElement>('[data-slot="combobox-input"]') ?? undefined),
  triggerRef: toRef(() => triggerRef.value?.$el as HTMLButtonElement | undefined),
  listRef: toRef(() => listRef.value?.$el as HTMLElement | undefined)
})
</script>

<!-- `ComboboxContent` is never inside another component: UI SDK's root looks for it among its children's elements,
and renders a bare content of its own when it doesn't find it. So `ComboboxValue` stops before it, and the field
group is reset inside it. -->
<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemTemplate v-slot="{ item, index, row }">
    <ComboboxItemPart
      v-slot="{ state }"
      :value="item.value"
      :label="item.label"
      :keywords="item.keywords"
      :disabled="item.disabled"
      :index="row"
      :style="row !== undefined && virtualRows ? { position: 'absolute', insetInline: 0, top: `${row * virtualRows.row}px`, height: `${virtualRows.row}px` } : undefined"
      :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class] })"
    >
      <slot name="item" v-bind="itemOf(item, index, state)">
        <slot name="item-leading" v-bind="itemOf(item, index, state)">
          <ComboboxItemIcon v-if="item.icon" :class="ui.itemIcon({ class: [props.ui?.itemIcon, item.ui?.itemIcon] })">
            <UIcon :name="item.icon" />
          </ComboboxItemIcon>
          <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="combobox-item-leading-avatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar] })" />
          <UChip
            v-else-if="item.chip"
            :size="itemSize"
            inset
            standalone
            v-bind="item.chip"
            data-slot="combobox-item-leading-chip"
            :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip] })"
          />
        </slot>

        <span data-slot="combobox-item-wrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
          <ComboboxItemText v-slot="{ state: text }" :class="ui.itemText({ class: [props.ui?.itemText, item.ui?.itemText] })">
            <slot name="item-label" :item="item" :index="index" :selected="state.selected" :segments="text.segments">
              {{ item.label }}
            </slot>
          </ComboboxItemText>

          <span v-if="item.description || !!slots['item-description']" data-slot="combobox-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
            <slot name="item-description" :item="item" :index="index" :selected="state.selected">
              {{ item.description }}
            </slot>
          </span>
        </span>

        <span data-slot="combobox-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
          <slot name="item-trailing" v-bind="itemOf(item, index, state)" />

          <ComboboxItemIndicator :class="ui.itemIndicator({ class: [props.ui?.itemIndicator, item.ui?.itemIndicator] })">
            <UIcon :name="props.selectedIcon || appConfig.ui.icons.check" />
          </ComboboxItemIndicator>
        </span>
      </slot>
    </ComboboxItemPart>
  </DefineItemTemplate>

  <DefineSelectAllTemplate v-slot="{ group }">
    <ComboboxSelectAll v-slot="{ state }" :class="ui.selectAll({ class: props.ui?.selectAll })">
      <slot name="select-all" :checked="state.checked" :indeterminate="state.indeterminate" :group="group">
        <span data-slot="combobox-item-wrapper" :class="ui.itemWrapper({ class: props.ui?.itemWrapper })">
          {{ t('combobox.selectAll') }}
        </span>

        <span v-if="state.checked || state.indeterminate" data-slot="combobox-item-trailing" :class="ui.itemTrailing({ class: props.ui?.itemTrailing })">
          <UIcon :name="state.indeterminate ? appConfig.ui.icons.minus : (props.selectedIcon || appConfig.ui.icons.check)" data-slot="combobox-select-all-icon" :class="ui.selectAllIcon({ class: props.ui?.selectAllIcon })" />
        </span>
      </slot>
    </ComboboxSelectAll>
  </DefineSelectAllTemplate>

  <DefineCreateTemplate>
    <ComboboxCreate v-slot="{ state }" :min-length="create.minLength" :on-create="props.onCreate" :class="ui.create({ class: [props.ui?.create, create.class] })">
      <slot name="create" :query="state.query" :pending="state.pending" :error="state.error">
        <span data-slot="combobox-item-wrapper" :class="ui.itemWrapper({ class: props.ui?.itemWrapper })">
          {{ t('combobox.create', { label: state.query }) }}
        </span>

        <span v-if="state.pending" data-slot="combobox-item-trailing" :class="ui.itemTrailing({ class: props.ui?.itemTrailing })">
          <UIcon :name="props.loadingIcon || appConfig.ui.icons.loading" data-slot="combobox-create-icon" :class="ui.createIcon({ class: props.ui?.createIcon })" />
        </span>
      </slot>
    </ComboboxCreate>
  </DefineCreateTemplate>

  <DefineLeadingTemplate v-slot="{ selection, item }">
    <span data-slot="combobox-leading" :class="ui.leading({ class: props.ui?.leading })">
      <slot name="leading" v-bind="boxOf(selection)">
        <UIcon v-if="item?.icon" :name="item.icon" data-slot="combobox-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon, loading: false })" />
        <UAvatar v-else-if="item?.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="combobox-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
        <UChip
          v-else-if="item?.chip"
          :size="itemSize"
          inset
          standalone
          v-bind="item.chip"
          data-slot="combobox-leading-chip"
          :class="ui.leadingChip({ class: props.ui?.leadingChip })"
        />
        <UIcon v-else-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="combobox-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
        <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="combobox-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
      </slot>
    </span>
  </DefineLeadingTemplate>

  <ComboboxRoot
    v-bind="rootProps"
    :items="items"
    :empty-items="emptyItems"
    :default-query="props.defaultQuery ?? (inContent ? '' : undefined)"
    :name="name"
    :disabled="disabled"
    :status="props.status ?? (props.loading ? 'loading' : undefined)"
    :announcement="announce"
    :pending-announcement="props.pendingAnnouncement ?? t('combobox.loading')"
    :controller="rootController"
    @value-change="onValueChange"
    @open-change="onOpenChange"
    @open-change-complete="onOpenChangeComplete"
    @query-change="onQueryChange"
    @highlight="(value, details) => { onHighlight(details.index); emits('highlight', value, details) }"
    @load-more="emits('loadMore')"
    @dismiss-attempt="emits('dismissAttempt', $event)"
  >
    <div ref="rootRef" data-slot="combobox" :class="ui.root({ class: [props.ui?.root, props.class] })" @click="onRootClick">
      <ComboboxValue v-slot="{ state: selection }">
        <ComboboxTrigger
          v-if="inContent"
          :id="id"
          ref="triggerRef"
          :class="ui.trigger({ class: props.ui?.trigger })"
          v-bind="controlAttrs"
        >
          <ReuseLeadingTemplate v-if="hasLeading(selection.value)" :selection="selection" :item="valueItemOf(selection.value)" />

          <span data-slot="combobox-value" :data-placeholder="selection.label ? undefined : ''" :class="ui.value({ class: props.ui?.value, leading: hasLeading(selection.value) })">
            <slot v-bind="boxOf(selection)">
              {{ selection.label || (props.placeholder ?? '&nbsp;') }}
            </slot>
          </span>

          <slot name="trailing" v-bind="boxOf(selection)">
            <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="combobox-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
          </slot>
        </ComboboxTrigger>

        <template v-else>
          <ComboboxChips v-if="chips" :class="ui.chips({ class: props.ui?.chips, leading: hasLeading(selection.value) })">
            <ComboboxChip v-for="(chip, index) in chipsOf(selection)" :key="keyOf(chip.value)" :value="chip.value" :class="ui.chip({ class: [props.ui?.chip, chip.item.ui?.chip] })">
              <span data-slot="combobox-chip-text" :class="ui.chipText({ class: [props.ui?.chipText, chip.item.ui?.chipText] })">
                <slot name="chip-text" :item="(chip.item as any)" :index="index" :label="chip.label">
                  {{ chip.label }}
                </slot>
              </span>

              <ComboboxChipRemove :aria-label="t('combobox.remove', { label: chip.label })" :class="ui.chipRemove({ class: [props.ui?.chipRemove, chip.item.ui?.chipRemove] })">
                <slot name="chip-remove" :item="(chip.item as any)" :index="index" :label="chip.label" :ui="ui">
                  <UIcon :name="props.removeIcon || appConfig.ui.icons.close" data-slot="combobox-chip-remove-icon" :class="ui.chipRemoveIcon({ class: [props.ui?.chipRemoveIcon, chip.item.ui?.chipRemoveIcon] })" />
                </slot>
              </ComboboxChipRemove>
            </ComboboxChip>

            <ComboboxChipsOverflow v-if="!!props.chipsOverflow" v-slot="{ state }" :class="ui.chipsOverflow({ class: props.ui?.chipsOverflow })">
              <slot name="chips-overflow" :count="state.count" :labels="state.labels">
                +{{ state.count }}
              </slot>
            </ComboboxChipsOverflow>

            <ComboboxInput
              :id="id"
              :placeholder="props.placeholder"
              :class="ui.input({ class: props.ui?.input, leading: hasLeading(selection.value) })"
              v-bind="controlAttrs"
              @focus="onFocus"
              @blur="onBlur"
              @change.stop
            />
          </ComboboxChips>

          <ComboboxInput
            v-else
            :id="id"
            :placeholder="props.placeholder"
            :class="ui.input({ class: props.ui?.input, leading: hasLeading(selection.value) })"
            v-bind="controlAttrs"
            @focus="onFocus"
            @blur="onBlur"
            @change.stop
          />

          <slot v-bind="boxOf(selection)" />

          <ReuseLeadingTemplate v-if="hasLeading(selection.value)" :selection="selection" :item="valueItemOf(selection.value)" />
        </template>

        <ComboboxClear v-if="!!props.clear && !disabled && !props.readOnly" :keep-mounted="clear.keepMounted" :aria-label="clear.label ?? t('combobox.clear')" :class="ui.clear({ class: [props.ui?.clear, clear.class] })">
          <UIcon :name="clear.icon || props.clearIcon || appConfig.ui.icons.close" data-slot="combobox-clear-icon" :class="ui.clearIcon({ class: props.ui?.clearIcon })" />
        </ComboboxClear>

        <ComboboxTrigger v-if="!inContent && (isTrailing || !!slots.trailing)" ref="triggerRef" :aria-label="t('combobox.trigger')" :class="ui.trigger({ class: props.ui?.trigger })">
          <slot name="trailing" v-bind="boxOf(selection)">
            <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="combobox-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
          </slot>
        </ComboboxTrigger>
      </ComboboxValue>

      <ComboboxContent :class="ui.content({ class: props.ui?.content })" v-bind="contentProps">
        <FieldGroupReset>
          <slot name="content-top" />

          <div v-if="inContent" data-slot="combobox-input-group" :class="ui.inputGroup({ class: [props.ui?.inputGroup, input.class] })">
            <ComboboxInput
              autofocus
              :placeholder="input.placeholder ?? t('combobox.filterPlaceholder')"
              :aria-label="input.label ?? input.placeholder ?? t('combobox.filterPlaceholder')"
              :class="ui.input({ class: props.ui?.input, leading: false, trailing: false, multiple: false })"
            />
            <UIcon v-if="input.icon" :name="input.icon" data-slot="combobox-input-icon" :class="ui.inputIcon({ class: props.ui?.inputIcon })" />
          </div>

          <ComboboxEmpty v-slot="{ state }" :class="ui.empty({ class: props.ui?.empty })">
            <slot name="empty" :query="state.query" :loading="state.loading">
              {{ state.loading ? t('combobox.loading') : state.query ? t('combobox.noMatch', { searchTerm: state.query }) : t('combobox.noData') }}
            </slot>
          </ComboboxEmpty>

          <ComboboxList ref="listRef" v-slot="{ state }" :class="ui.list({ class: props.ui?.list })" @scroll="onScroll">
            <ReuseCreateTemplate v-if="!!props.create && create.position === 'top'" />
            <ReuseSelectAllTemplate v-if="!!props.selectAll && !!props.multiple" />

            <div v-if="virtualRows" :style="{ position: 'relative', height: `${flatten(state.items).length * virtualRows.row}px` }">
              <ReuseItemTemplate v-for="{ item, index } in windowed(state.items)" :key="keyOf(item.value)" :item="item" :index="index" :row="index" />
            </div>

            <template v-for="(entry, index) in visible(state.items)" v-else :key="index">
              <ComboboxSeparatorPart v-if="entry.type === 'separator'" :class="ui.separator({ class: [props.ui?.separator, entry.class] })" />

              <ComboboxGroupPart v-else-if="entry.type === 'group'" :class="ui.group({ class: [props.ui?.group, entry.ui?.group, entry.class] })">
                <ComboboxGroupLabel v-if="entry.label" :class="ui.groupLabel({ class: [props.ui?.groupLabel, entry.ui?.groupLabel] })">
                  {{ entry.label }}
                </ComboboxGroupLabel>

                <ReuseSelectAllTemplate v-if="!!entry.selectAll && !!props.multiple" :group="entry" />

                <ReuseItemTemplate v-for="(item, itemIndex) in entry.items" :key="keyOf(item.value)" :item="item" :index="itemIndex" />
              </ComboboxGroupPart>

              <ReuseItemTemplate v-else :key="keyOf(entry.value)" :item="entry" :index="index" />
            </template>

            <ReuseCreateTemplate v-if="!!props.create && create.position !== 'top'" />
          </ComboboxList>

          <ComboboxStatus v-if="!!slots.status" v-slot="{ state }" :class="ui.status({ class: props.ui?.status })">
            <slot name="status" :status="state.status" :loading="state.loading" :count="state.count" />
          </ComboboxStatus>

          <slot name="content-bottom" />

          <ComboboxArrow v-if="!!props.arrow" :class="ui.arrow({ class: props.ui?.arrow })" />
        </FieldGroupReset>
      </ComboboxContent>
    </div>
  </ComboboxRoot>
</template>
