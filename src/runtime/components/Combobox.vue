<script lang="ts">
import type { ComputedRef, VNode, StyleValue } from 'vue'
import type { AriaDataAttributes } from '../types/utils'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, DismissAttemptDetails, TextChangeDetails } from '@ui-sdk/core'
import type { ListAnnouncement, ListHighlightDetails, MatchSegment, ComboboxContentProps, ComboboxStatusState, ComboboxValueProps, ComboboxValueChangeReason, ComboboxOpenChangeReason, ComboboxQueryChangeReason, ComboboxDismissReason, ComboboxSelectAllState, ComboboxItemState, ComboboxSharedOptions } from '@ui-sdk/vue/combobox'
import theme from '../theme/combobox'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { AvatarProps } from './Avatar.vue'
import type { ButtonProps } from './Button.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { InputProps } from './Input.vue'
import type { ModelModifiers, ApplyModifiers } from '../types/input'
import type { InputHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Combobox = ComponentConfig<typeof theme, AppConfig, 'combobox'>

export type { ComboboxValueChangeReason, ComboboxOpenChangeReason, ComboboxQueryChangeReason, ComboboxDismissReason, ComboboxChangeOptions, ComboboxArrowState, ComboboxChipState, ComboboxChipsOverflowState, ComboboxClearState, ComboboxContentState, ComboboxCreateState, ComboboxEmptyState, ComboboxInputState, ComboboxItemIconState, ComboboxItemIndicatorState, ComboboxItemState, ComboboxItemTextState, ComboboxSelectAllState, ComboboxStatusState, ComboboxTriggerState, ComboboxValueState, ComboboxContentProps, ComboboxValueProps } from '@ui-sdk/vue/combobox'

/**
 * An item of the list: UI SDK's `ListItem`, with the fields Nuxt UI renders.
 */
interface ComboboxItemBase<V = string> extends AriaDataAttributes {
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
  /** Flips the icon in right-to-left text, for icons that point a way, like arrows. */
  mirror?: boolean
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
 * The clear button: a Button, with its props, and `keepMounted` to keep it in the page while there is nothing to clear.
 */
export interface ComboboxClearProps extends Partial<Omit<ButtonProps, LinkPropsKeys>> {
  /** Whether the button stays in the page while there's nothing to clear. */
  keepMounted?: boolean
}

/**
 * The option that selects or clears every matching item.
 */
export interface ComboboxSelectAllProps {
  /** The text of the option. */
  label?: string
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
   * Where the option sits in the list. A virtualized list renders it at the bottom.
   * @defaultValue 'bottom'
   */
  position?: 'top' | 'bottom'
  class?: any
}

/**
 * The input, when it sits in the content.
 */
export interface ComboboxInputProps extends AriaDataAttributes, InputHTMLAttributes {
  placeholder?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** The accessible name of the input. */
  label?: string
  class?: any
}

/**
 * UI SDK's root options that don't depend on `multiple`, with their docs and defaults. The items are ours, for our item
 * type, the callbacks are emits, and the position is in `content`.
 */
type ComboboxRootProps<V> = Omit<ComboboxSharedOptions<V>, 'items' | 'emptyItems' | 'onOpenChange' | 'onOpenChangeComplete' | 'onQueryChange' | 'onLoadMore' | 'onHighlight' | 'onDismissAttempt' | 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'keepMounted'>

export interface ComboboxProps<T extends readonly ComboboxItem<any>[] = ComboboxItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends ComboboxRootProps<ComboboxItemValue<T>>, Pick<ComboboxValueProps, 'maxLabels' | 'getMoreLabel'>, UseComponentIconsProps, /** @vue-ignore */ Omit<InputHTMLAttributes, 'disabled' | 'name' | 'placeholder' | 'autofocus' | 'required' | 'form' | 'size'> {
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
  /** Items shown instead of `items` while the input is empty, like recent choices or suggestions. */
  emptyItems?: readonly ComboboxItem<any>[]
  /**
   * Whether Escape, an outside press, focus leaving and a swipe can close the list.
   * @defaultValue true
   */
  dismissible?: boolean
  /** Logs every state change with its reason to the console, in development. */
  debug?: boolean
  /**
   * The content of the list. It is anchored to the box.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: Omit<ComboboxContentProps, 'container'>
  /**
   * Display an arrow alongside the list. The gap of `content.sideOffset` is then kept between the trigger and the tip of the arrow.
   * @defaultValue false
   */
  arrow?: boolean
  /** The placeholder text when the input is empty. With `inputInContent`, the text of the trigger while nothing is selected. */
  placeholder?: string
  /**
   * Display a clear button in place of the trigger while there is a value or a text to clear.
   * Can be an object to pass props to the [Button](https://ui.nuxt.com/docs/components/button), and `keepMounted`.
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
   * With `multiple`, display an option at the top of the list that selects or clears every matching item. A virtualized list renders none.
   * Can be an object: `{ label, class }`.
   * @defaultValue false
   */
  selectAll?: boolean | ComboboxSelectAllProps
  /**
   * With `multiple`, keep the chips on one line and count the ones that don't fit.
   * @defaultValue false
   */
  chipsOverflow?: boolean
  /**
   * Display the icon of the selected item before the input, without `multiple`.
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

type ItemSlotProps<I> = (props: { item: I, index: number, ui: Combobox['ui'] } & ComboboxItemState) => VNode[]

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
  /** `disabled` is set when the combobox is disabled or read-only, so the chip can't be removed. */
  'chip-text'?(props: { item: I, index: number, label: string, disabled: boolean }): VNode[]
  'chip-remove'?(props: { item: I, index: number, label: string, disabled: boolean, ui: Combobox['ui'] }): VNode[]
  'chips-overflow'?(props: { count: number, labels: string[] }): VNode[]
  'empty'?(props: { query: string, loading: boolean }): VNode[]
  /** Renders a live region under the list, for loading and result counts. */
  'status'?(props: ComboboxStatusState): VNode[]
  'item'?: ItemSlotProps<I>
  'item-leading'?: ItemSlotProps<I>
  'item-label'?(props: { item: I, index: number, segments: MatchSegment[], matched: boolean } & ComboboxItemState): VNode[]
  'item-description'?(props: { item: I, index: number } & ComboboxItemState): VNode[]
  'item-trailing'?: ItemSlotProps<I>
  /** The content of the select all option: its label and its indicator. */
  'select-all'?(props: { state: ComboboxSelectAllState, ui: Combobox['ui'] }): VNode[]
  'create'?(props: { query: string, pending: boolean, error: unknown }): VNode[]
  'content-top'?: (props?: {}) => VNode[]
  'content-bottom'?: (props?: {}) => VNode[]
}
</script>

<script setup lang="ts" generic="T extends readonly ComboboxItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { computed, mergeProps, onMounted, onScopeDispose, ref, toRef, useAttrs, useTemplateRef } from 'vue'
import { Combobox as ComboboxRoot, ComboboxInput, ComboboxTrigger, ComboboxClear, ComboboxValue, ComboboxChips, ComboboxChip, ComboboxChipRemove, ComboboxChipsOverflow, ComboboxContent, ComboboxEmpty, ComboboxStatus, ComboboxList, ComboboxGroup as ComboboxGroupPart, ComboboxGroupLabel, ComboboxSeparator as ComboboxSeparatorPart, ComboboxItem as ComboboxItemPart, ComboboxItemIcon, ComboboxItemText, ComboboxItemIndicator, ComboboxSelectAll, ComboboxCreate, ComboboxArrow, ComboboxValueIcon, createComboboxController } from '@ui-sdk/vue/combobox'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useButtonGroup, ButtonGroupReset } from '../composables/useButtonGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { looseToNumber, omit, omitUnsafeAttrs } from '../utils'
import { getItemAttrs } from '../utils/attributes'
import { isFieldClick, useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { getAvatarSize, getItemSize } from '../utils/size'
import { getEstimateSize } from '../utils/virtualizer'
import { useVirtualScroll } from '../composables/useVirtualScroll'
import { useComboboxParts } from '../parts/combobox'
import UIcon from './Icon.vue'
import UButton from './Button.vue'
import UAvatar from './Avatar.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ComboboxProps<T, M, Mod>>(), {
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
const rootProps: ComputedRef<Record<string, unknown>> = useForwardProps(props, ['defaultValue', 'multiple', 'maxSelected', 'open', 'defaultOpen', 'query', 'filter', 'itemToValue', 'itemToLabel', 'isItemEqualToValue', 'autoHighlight', 'keepQuery', 'allowCustomValue', 'loop', 'modal', 'presentation', 'dismissible', 'readOnly', 'required', 'form', 'debug', 'container'])

const { emitFormBlur, emitFormFocus, emitFormInput, emitFormChange, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<InputProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => props.multiple ? [] : null)
const { orientation, size: buttonGroupSize } = useButtonGroup<InputProps>(_props)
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
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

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
  buttonGroup: orientation.value,
  multiple: chips.value,
  chipsOverflow: !!props.chipsOverflow,
  inputInContent: inContent.value
}))

// The parts take the classes of their theme slot from here
useComboboxParts(ui, () => props.ui, ['clear'])

// eslint-disable-next-line vue/no-dupe-keys
const clear = computed<ComboboxClearProps>(() => typeof props.clear === 'object' ? props.clear : {})
// eslint-disable-next-line vue/no-dupe-keys
const create = computed<ComboboxCreateProps>(() => typeof props.create === 'object' ? props.create : {})
const input = computed<ComboboxInputProps>(() => typeof props.inputInContent === 'object' ? props.inputInContent : {})
// eslint-disable-next-line vue/no-dupe-keys
const selectAll = computed<ComboboxSelectAllProps>(() => typeof props.selectAll === 'object' ? props.selectAll : {})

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

// With `valueIcon`, whether UI SDK's `ComboboxValueIcon` shows: the selected item has an icon, which it copies
function hasValueIcon(value: unknown) {
  return !!props.valueIcon && !props.multiple && !!selectedOf(value)?.icon
}

// Whether something sits before the input: the leading icon or avatar, the slot, or the icon of the value
function hasLeading(value: unknown) {
  return isLeading.value || !!props.avatar || !!slots.leading || hasValueIcon(value)
}

// What the slots of the box receive. `any`: the types come from `items`, which the template can't follow
function boxOf(selection: Selection): any {
  return { modelValue: selection.value, item: selectedOf(selection.value), labels: selection.labels, open: isOpen.value, ui: ui.value }
}

// What the slots of an item receive. The state of a part reads its fields lazily, so `v-bind` would spread nothing: they are copied
function itemState(state: ComboboxItemState): ComboboxItemState {
  const { highlighted, selected, disabled, maxReached } = state
  return { highlighted, selected, disabled, maxReached }
}

function itemOf(item: Item, index: number, state: ComboboxItemState): any {
  return { item, index, ...itemState(state), ui: ui.value }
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
// A virtualized list renders one row per item, groups flattened, and the create option after the rows, whatever its
// `position`: UI SDK's highlight index counts the option, so above the rows the row it scrolls to would be one off.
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

function windowed(entries: unknown) {
  const rows = flatten(entries)
  const { overscan, row } = virtualRows.value!
  // Before the list is measured, like on the server, render a screen of rows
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
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormChange()
    emitFormInput()
  }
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

// `class` and `style` land on the root, the box. The other attributes land on the control a label and an agent address:
// the input, or the trigger with the input in the content.
const controlAttrs = computed(() => ({
  ...omitUnsafeAttrs(omit(attrs, ['style']))
}))

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, row?: number }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    row: { type: Number, required: false }
  }
})
const [DefineCreateTemplate, ReuseCreateTemplate] = createReusableTemplate()
const [DefineLeadingTemplate, ReuseLeadingTemplate] = createReusableTemplate<{ selection: Selection }>({
  props: {
    selection: { type: Object, required: true }
  }
})

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const triggerRef = useTemplateRef('triggerRef')
const listRef = useTemplateRef('listRef')
// The rows in view, measured once the list renders and when it resizes
const { scroll, onScroll } = useVirtualScroll(() => virtualRows.value ? listRef.value?.$el as HTMLElement | undefined : undefined)

// The list is as wide as the box and opens against it, whatever the box holds
// The tip of the arrow sticks out of the content by half the diagonal of its square, 7px for the 10px one of the theme:
// the gap is then kept between the trigger and that tip.
const contentProps = toRef(() => {
  const content = defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8, anchor: rootRef.value }) as ComboboxContentProps
  return props.arrow ? { ...content, sideOffset: (content.sideOffset ?? 0) + 7 } : content
})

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
      v-bind="getItemAttrs(item)"
      :value="item.value"
      :label="item.label"
      :keywords="item.keywords"
      :disabled="item.disabled"
      :index="row"
      :style="row !== undefined && virtualRows ? { position: 'absolute', insetInline: 0, top: `${row * virtualRows.row}px`, height: `${virtualRows.row}px` } : undefined"
      :class="[item.ui?.item, item.class]"
    >
      <slot name="item" v-bind="itemOf(item, index, state)">
        <slot name="item-leading" v-bind="itemOf(item, index, state)">
          <ComboboxItemIcon v-if="item.icon" :mirror="item.mirror" :class="item.ui?.itemIcon">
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
          <ComboboxItemText v-if="!!slots['item-label']" v-slot="{ state: text }" :class="item.ui?.itemText">
            <slot
              name="item-label"
              :item="item"
              :index="index"
              v-bind="itemState(state)"
              :segments="text.segments"
              :matched="text.matched"
            />
          </ComboboxItemText>
          <ComboboxItemText v-else :class="item.ui?.itemText" />

          <span v-if="item.description || !!slots['item-description']" data-slot="combobox-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
            <slot name="item-description" :item="item" :index="index" v-bind="itemState(state)">
              {{ item.description }}
            </slot>
          </span>
        </span>

        <span data-slot="combobox-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
          <slot name="item-trailing" v-bind="itemOf(item, index, state)" />

          <ComboboxItemIndicator :class="item.ui?.itemIndicator">
            <UIcon :name="props.selectedIcon || appConfig.ui.icons.check" />
          </ComboboxItemIndicator>
        </span>
      </slot>
    </ComboboxItemPart>
  </DefineItemTemplate>

  <DefineCreateTemplate>
    <ComboboxCreate v-slot="{ state }" :min-length="create.minLength" :on-create="props.onCreate" :class="create.class">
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

  <DefineLeadingTemplate v-slot="{ selection }">
    <span data-slot="combobox-leading" :class="ui.leading({ class: props.ui?.leading })">
      <slot name="leading" v-bind="boxOf(selection)">
        <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="combobox-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
        <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="combobox-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
      </slot>

      <ComboboxValueIcon v-if="props.valueIcon && !props.multiple" />
    </span>
  </DefineLeadingTemplate>

  <ComboboxRoot
    v-bind="rootProps"
    :value="model"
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
    <div ref="rootRef" data-slot="combobox" :class="ui.root({ class: [props.ui?.root, props.class] })" :style="attrs.style as StyleValue" @click="onRootClick">
      <ComboboxValue v-slot="{ state: selection }" :max-labels="props.maxLabels" :get-more-label="props.getMoreLabel ?? (count => t('select.more', { count }))">
        <ComboboxTrigger
          v-if="inContent"
          :id="props.id"
          ref="triggerRef"
          v-bind="controlAttrs"
        >
          <ReuseLeadingTemplate v-if="hasLeading(selection.value)" :selection="selection" />

          <span data-slot="combobox-value-text" :data-placeholder="selection.label ? undefined : ''" :class="ui.valueText({ class: props.ui?.valueText, leading: hasLeading(selection.value) })">
            <slot v-bind="boxOf(selection)">
              {{ selection.label || (props.placeholder ?? '&nbsp;') }}
            </slot>
          </span>

          <slot name="trailing" v-bind="boxOf(selection)">
            <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="combobox-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
          </slot>
        </ComboboxTrigger>

        <template v-else>
          <ComboboxChips v-if="chips" :leading="hasLeading(selection.value)">
            <ComboboxChip v-for="(chip, index) in chipsOf(selection)" :key="keyOf(chip.value)" v-slot="{ state: chipState }" :value="chip.value" :class="chip.item.ui?.chip">
              <span data-slot="combobox-chip-text" :class="ui.chipText({ class: [props.ui?.chipText, chip.item.ui?.chipText] })">
                <slot name="chip-text" :item="(chip.item as any)" :index="index" :label="chip.label" :disabled="chipState.disabled">
                  {{ chip.label }}
                </slot>
              </span>

              <ComboboxChipRemove :aria-label="t('combobox.remove', { label: chip.label })" :class="chip.item.ui?.chipRemove">
                <slot
                  name="chip-remove"
                  :item="(chip.item as any)"
                  :index="index"
                  :label="chip.label"
                  :disabled="chipState.disabled"
                  :ui="ui"
                >
                  <UIcon :name="props.removeIcon || appConfig.ui.icons.close" data-slot="combobox-chip-remove-icon" :class="ui.chipRemoveIcon({ class: [props.ui?.chipRemoveIcon, chip.item.ui?.chipRemoveIcon] })" />
                </slot>
              </ComboboxChipRemove>
            </ComboboxChip>

            <ComboboxChipsOverflow v-if="!!props.chipsOverflow" v-slot="{ state }">
              <slot name="chips-overflow" :count="state.count" :labels="state.labels">
                +{{ state.count }}
              </slot>
            </ComboboxChipsOverflow>

            <ComboboxInput
              :id="props.id"
              :placeholder="props.placeholder"
              :leading="hasLeading(selection.value)"
              v-bind="controlAttrs"
              @focus="onFocus"
              @blur="onBlur"
              @change.stop
            />
          </ComboboxChips>

          <ComboboxInput
            v-else
            :id="props.id"
            :placeholder="props.placeholder"
            :leading="hasLeading(selection.value)"
            v-bind="controlAttrs"
            @focus="onFocus"
            @blur="onBlur"
            @change.stop
          />

          <slot v-bind="boxOf(selection)" />

          <ReuseLeadingTemplate v-if="hasLeading(selection.value)" :selection="selection" />
        </template>

        <ComboboxClear v-if="!!props.clear && !disabled && !props.readOnly" :keep-mounted="clear.keepMounted">
          <template #render="{ props: clearProps }">
            <UButton
              :icon="props.clearIcon || appConfig.ui.icons.close"
              :size="size"
              color="neutral"
              variant="ghost"
              :aria-label="t('combobox.clear')"
              data-slot="combobox-clear"
              v-bind="mergeProps(omit(clear, ['keepMounted', 'class']), clearProps)"
              :class="ui.clear({ class: [props.ui?.clear, clear.class] })"
            />
          </template>
        </ComboboxClear>

        <ComboboxTrigger v-if="!inContent && (isTrailing || !!slots.trailing)" ref="triggerRef" :aria-label="t('combobox.trigger')">
          <slot name="trailing" v-bind="boxOf(selection)">
            <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="combobox-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
          </slot>
        </ComboboxTrigger>
      </ComboboxValue>

      <ComboboxContent v-bind="contentProps">
        <ButtonGroupReset>
          <slot name="content-top" />

          <div v-if="inContent" data-slot="combobox-input-group" :class="ui.inputGroup({ class: [props.ui?.inputGroup, input.class] })">
            <ComboboxInput
              autofocus
              :placeholder="input.placeholder ?? t('combobox.filterPlaceholder')"
              :aria-label="input.label ?? input.placeholder ?? t('combobox.filterPlaceholder')"
              :leading="false"
              :trailing="false"
              :multiple="false"
              v-bind="omit(input, ['placeholder', 'icon', 'label', 'class'])"
            />
            <UIcon v-if="input.icon" :name="input.icon" data-slot="combobox-input-icon" :class="ui.inputIcon({ class: props.ui?.inputIcon })" />
          </div>

          <ComboboxEmpty v-slot="{ state }">
            <slot name="empty" :query="state.query" :loading="state.loading">
              {{ state.loading ? t('combobox.loading') : state.query ? t('combobox.noMatch', { searchTerm: state.query }) : t('combobox.noData') }}
            </slot>
          </ComboboxEmpty>

          <ComboboxList ref="listRef" v-slot="{ state }" @scroll="onScroll">
            <ReuseCreateTemplate v-if="!!props.create && create.position === 'top' && !virtualRows" />
            <template v-if="!!props.selectAll && !!props.multiple && !virtualRows">
              <ComboboxSelectAll v-slot="{ state: selectAllState }" :class="selectAll.class">
                <slot name="select-all" :state="selectAllState" :ui="ui">
                  {{ selectAll.label ?? t('combobox.selectAll') }}

                  <span data-slot="combobox-select-all-indicator" :class="ui.selectAllIndicator({ class: props.ui?.selectAllIndicator })">
                    <UIcon v-if="selectAllState.checked || selectAllState.indeterminate" :name="selectAllState.checked ? (props.selectedIcon || appConfig.ui.icons.check) : appConfig.ui.icons.minus" />
                  </span>
                </slot>
              </ComboboxSelectAll>
              <ComboboxSeparatorPart />
            </template>

            <div v-if="virtualRows" :style="{ position: 'relative', height: `${flatten(state.items).length * virtualRows.row}px` }">
              <ReuseItemTemplate v-for="{ item, index } in windowed(state.items)" :key="keyOf(item.value)" :item="item" :index="index" :row="index" />
            </div>

            <template v-for="(entry, index) in visible(state.items)" v-else :key="index">
              <ComboboxSeparatorPart v-if="entry.type === 'separator'" :class="entry.class" />

              <ComboboxGroupPart v-else-if="entry.type === 'group'" :class="[entry.ui?.group, entry.class]">
                <ComboboxGroupLabel v-if="entry.label" :class="entry.ui?.groupLabel">
                  {{ entry.label }}
                </ComboboxGroupLabel>

                <ReuseItemTemplate v-for="(item, itemIndex) in entry.items" :key="keyOf(item.value)" :item="item" :index="itemIndex" />
              </ComboboxGroupPart>

              <ReuseItemTemplate v-else :key="keyOf(entry.value)" :item="entry" :index="index" />
            </template>

            <ReuseCreateTemplate v-if="!!props.create && (create.position !== 'top' || !!virtualRows)" />
          </ComboboxList>

          <ComboboxStatus v-if="!!slots.status" v-slot="{ state }">
            <slot name="status" :status="state.status" :loading="state.loading" :count="state.count" />
          </ComboboxStatus>

          <slot name="content-bottom" />

          <ComboboxArrow v-if="!!props.arrow" />
        </ButtonGroupReset>
      </ComboboxContent>
    </div>
  </ComboboxRoot>
</template>
