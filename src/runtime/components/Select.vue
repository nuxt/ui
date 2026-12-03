<script lang="ts">
import type { ComputedRef, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, DismissAttemptDetails, TextChangeDetails } from '@ui-sdk/core'
import type { ListItem, ListGroup, ListSeparator, ListFilter, ListAnnouncement, ListHighlightDetails, MatchSegment, SelectController, SelectContentProps, SelectClearProps as SelectClearPartProps, SelectValueProps, SelectStatusState, SelectDismissReason, SelectValueChangeReason, SelectOpenChangeReason, SelectQueryChangeReason } from '@ui-sdk/vue/select'
import theme from '../theme/select'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { AvatarProps } from './Avatar.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { InputProps } from './Input.vue'
import type { ModelModifiers, ApplyModifiers } from '../types/input'
import type { ButtonHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Select = ComponentConfig<typeof theme, AppConfig, 'select'>

/**
 * An item of the list: UI SDK's `ListItem` (`value`, `label`, `keywords`, `disabled`), with the fields Nuxt UI renders.
 */
interface SelectItemBase<V = string> extends ListItem<V> {
  type?: 'item'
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
  ui?: Partial<Pick<Select['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemLeadingChip' | 'itemWrapper' | 'itemText' | 'itemDescription' | 'itemTrailing' | 'itemIndicator'>>
}

/**
 * An item with the custom fields `TMeta` adds, like `SelectItemObject<string, { email: string }>`.
 * They reach the item slots typed.
 */
export type SelectItemObject<V = string, TMeta extends object = {}> = SelectItemBase<V> & TMeta

/**
 * The option that selects or clears every item, of the list or of its group.
 */
export interface SelectSelectAllProps {
  /** The text of the option. */
  label?: string
  class?: any
}

export interface SelectGroup<V = string, TMeta extends object = {}> extends ListGroup<V, SelectItemObject<V, TMeta>> {
  /** With `multiple`, display an option that selects or clears every item of the group. */
  selectAll?: boolean | SelectSelectAllProps
  class?: any
  ui?: Partial<Pick<Select['slots'], 'group' | 'groupLabel'>>
}

export interface SelectSeparator extends ListSeparator {
  class?: any
}

/**
 * UI SDK's `ListData` entry: a string, an item, a group or a separator.
 */
export type SelectItem<V = string, TMeta extends object = {}> = (V & string) | SelectItemObject<V, TMeta> | SelectGroup<V, TMeta> | SelectSeparator

type EntryItem<I> = I extends { type: 'group', items: readonly (infer G)[] } ? G : I extends { type: 'separator' } ? never : I
type EntryValue<I> = I extends string ? I : I extends { value: infer V } ? V : never
export type SelectItemValue<T extends readonly unknown[]> = EntryValue<EntryItem<T[number]>>
export type SelectModelValue<T extends readonly unknown[], M extends boolean = false> = M extends true ? SelectItemValue<T>[] : SelectItemValue<T> | null
// In the slots a string item is an object too, `{ value, label }`
type ToObject<I> = I extends string ? SelectItemObject<I> : I
type ItemOf<T extends readonly unknown[]> = ToObject<EntryItem<T[number]>>

/**
 * The clear button, a part of the select styled by its theme.
 */
export interface SelectClearProps extends SelectClearPartProps {
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** The accessible name of the button. */
  label?: string
  class?: any
}

/**
 * The search field, a part of the select styled by its theme.
 */
export interface SelectInputProps {
  placeholder?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** The accessible name of the field. */
  label?: string
  class?: any
}

/**
 * The options of UI SDK's Select root that don't depend on `multiple`, its `SelectSharedOptions`.
 * Written out until a UI SDK release exports that type: Vue can't resolve the exported `SelectOptions`, a union of conditional types.
 */
interface SelectRootProps<V> {
  /** Whether the list is open. Can be bound with `v-model:open`. */
  open?: boolean
  /** Whether the list starts open, when uncontrolled. */
  defaultOpen?: boolean
  /** The text in the search field. Can be bound with `v-model:query`. Closing the list empties it. */
  query?: string
  /** The search field's text at first, when uncontrolled. */
  defaultQuery?: string
  /**
   * How the search field narrows the list: `'contains'`, `'startsWith'`, a function of the item and the text, whose numeric
   * result also sorts the items, or `false` to keep every item, for results a server already filtered.
   * @defaultValue 'contains'
   */
  filter?: ListFilter<V>
  /** Whether results are loading or failed, for the `empty` and `status` slots. Sets `aria-busy` on the list while loading. */
  status?: 'idle' | 'loading' | 'error'
  /** What screen readers hear after typing pauses in the search field, without a `status` slot. Return `null` for nothing. */
  announcement?: (change: ListAnnouncement) => string | null | undefined
  /** The text the trigger shows while nothing is selected. */
  placeholder?: string
  /** The string an item's value submits as and is identified by, for object values. Objects use their `value` or `id` without it. */
  itemToValue?: (value: V) => string
  /** The text a value shows in the trigger, for values whose item isn't in `items`, like async results. */
  itemToLabel?: (value: V) => string
  /** Whether an item's value is the selected value, for object values that aren't the same object. */
  isItemEqualToValue?: (itemValue: V, value: V) => boolean
  /**
   * Whether arrow keys wrap from the last item to the first.
   * @defaultValue true
   */
  loop?: boolean
  /**
   * Keeps focus on the trigger while the list is open, and points at the highlighted item with `aria-activedescendant`.
   * @defaultValue false
   */
  virtualFocus?: boolean
  /**
   * `'pointer'`: an outside press only closes the list. `true`: also locks scroll and makes the rest of the page inert.
   * `false`: outside presses reach what they hit.
   * @defaultValue 'pointer'
   */
  modal?: boolean | 'pointer'
  /**
   * How the list presents. `'sheet'` slides it up from the bottom of the screen, where it can be swiped away,
   * and `'auto'` does that on small touch screens.
   * @defaultValue 'popover'
   */
  presentation?: 'popover' | 'sheet' | 'auto'
  /**
   * Whether Escape, an outside press, focus leaving and a sheet's swipe can close the list.
   * Pass `false` and ask in `@dismiss-attempt`.
   * @defaultValue true
   */
  dismissible?: boolean
  /** Disables the select like a native one: it can't be focused or changed, and the value isn't submitted. */
  disabled?: boolean
  /** Keeps the select focusable and its value submitted, but stops changes. */
  readOnly?: boolean
  /** Blocks form submission until a value is selected. */
  required?: boolean
  /** The name the value submits under. */
  name?: string
  /** The id of a form to belong to, when the select isn't inside that form. */
  form?: string
  /** A hint for the browser's autofill, like `'country'`. */
  autoComplete?: string
  /** Opens, closes, reads and sets the select from anywhere. Create one with `createSelectController()`{lang="ts-type"}. */
  controller?: SelectController<any, any>
  /** Renders the list into this element instead of in place, like a container inside a shadow root. */
  container?: Element | DocumentFragment | null
  /** Logs every state change with its reason to the console, in development builds. */
  debug?: boolean
}

export interface SelectProps<T extends readonly SelectItem<any>[] = SelectItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends SelectRootProps<SelectItemValue<T>>, Pick<SelectValueProps, 'maxLabels' | 'getMoreLabel'>, UseComponentIconsProps, /** @vue-ignore */ Omit<ButtonHTMLAttributes, 'type' | 'disabled' | 'name' | 'placeholder' | 'autocomplete' | 'form'> {
  id?: string
  /** The items as UI SDK's `ListData`: strings, items, `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T
  /** Items shown instead of `items` while the search field is empty, like recent choices. Needs `input`. */
  emptyItems?: readonly SelectItem<any>[]
  /** The controlled value of the Select. Can be bound with `v-model`. `null` selects nothing. */
  modelValue?: ApplyModifiers<SelectModelValue<T, M>, Mod>
  /** The value of the Select when initially rendered, and after a form reset. */
  defaultValue?: ApplyModifiers<SelectModelValue<T, M>, Mod>
  modelModifiers?: Mod
  /** Whether several items can be selected. The value is then a list, and the list stays open as items toggle. */
  multiple?: M & boolean
  /**
   * Display a search field in the list. Can be an object to pass props to it.
   * `{ placeholder: t('select.filterPlaceholder') }`{lang="ts-type"}
   * @defaultValue false
   */
  input?: boolean | SelectInputProps
  /**
   * The content of the list.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: Omit<SelectContentProps, 'container'>
  /**
   * Display an arrow alongside the list.
   * @defaultValue false
   */
  arrow?: boolean
  /**
   * Display a clear button beside the trigger while there is a value.
   * Can be an object: `{ icon, label, class, keepMounted }`.
   * @defaultValue false
   */
  clear?: boolean | SelectClearProps
  /**
   * The icon displayed in the clear button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  clearIcon?: IconProps['name']
  /**
   * With `multiple`, display an option that selects or clears every item.
   * Can be an object: `{ label, class }`.
   * @defaultValue false
   */
  selectAll?: boolean | SelectSelectAllProps
  /**
   * Display the icon of the selected item in the trigger.
   * @defaultValue false
   */
  valueIcon?: boolean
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
  color?: Select['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: Select['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Select['variants']['size']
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
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  class?: any
  ui?: Select['slots']
}

export interface SelectEmits<T extends readonly SelectItem<any>[], M extends boolean, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> {
  'update:modelValue': [value: ApplyModifiers<SelectModelValue<T, M>, Mod>]
  'update:open': [value: boolean]
  'update:query': [value: string]
  /** Runs before `update:modelValue`. `details.reason` says why, and `details.cancel()` stops it. */
  'valueChange': [value: SelectModelValue<T, M>, details: ChangeDetails<SelectValueChangeReason>]
  /** Runs before `update:open`. `details.reason` says why, and `details.cancel()` stops it. */
  'openChange': [open: boolean, details: ChangeDetails<SelectOpenChangeReason>]
  /** Runs once the list has finished opening or closing, after any animation. */
  'openChangeComplete': [open: boolean]
  'queryChange': [query: string, details: TextChangeDetails<SelectQueryChangeReason>]
  /** Runs when `dismissible` refused a dismissal made on purpose. */
  'dismissAttempt': [details: DismissAttemptDetails<SelectDismissReason>]
  'highlight': [value: SelectItemValue<T> | null, details: ListHighlightDetails]
  /** Runs when the highlight or scrolling reaches the last item, so the next page can load. */
  'loadMore': []
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

type TriggerSlotProps<T extends readonly SelectItem<any>[], M extends boolean, Mod extends Omit<ModelModifiers, 'lazy'>> = {
  modelValue: ApplyModifiers<SelectModelValue<T, M>, Mod>
  item: M extends true ? ItemOf<T>[] : ItemOf<T> | undefined
  open: boolean
  ui: Select['ui']
}

type ItemSlotProps<I> = { item: I, index: number, selected: boolean }

export interface SelectSlots<T extends readonly SelectItem<any>[] = SelectItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>, I = ItemOf<T>> {
  'leading'?(props: TriggerSlotProps<T, M, Mod>): VNode[]
  /** `label` is the labels joined, and `labels` each selected item's label. */
  'default'?(props: TriggerSlotProps<T, M, Mod> & { label: string, labels: string[] }): VNode[]
  'trailing'?(props: TriggerSlotProps<T, M, Mod>): VNode[]
  'empty'?(props: { query: string, loading: boolean }): VNode[]
  /** Renders a live region under the list, for loading and result counts. */
  'status'?(props: SelectStatusState): VNode[]
  'select-all'?(props: { checked: boolean, indeterminate: boolean, ui: Select['ui'] }): VNode[]
  'item'?(props: ItemSlotProps<I> & { ui: Select['ui'] }): VNode[]
  'item-leading'?(props: ItemSlotProps<I> & { ui: Select['ui'] }): VNode[]
  /** `segments` is the label in pieces, each marked when the search matched it. */
  'item-label'?(props: ItemSlotProps<I> & { segments: MatchSegment[], matched: boolean }): VNode[]
  'item-description'?(props: ItemSlotProps<I>): VNode[]
  'item-trailing'?(props: ItemSlotProps<I> & { ui: Select['ui'] }): VNode[]
  'content-top'?(props?: {}): VNode[]
  'content-bottom'?(props?: {}): VNode[]
}
</script>

<script setup lang="ts" generic="T extends readonly SelectItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { computed, onMounted, onScopeDispose, ref, toRef, useAttrs, useTemplateRef } from 'vue'
import { Select as SelectRoot, SelectTrigger, SelectValue, SelectValueIcon, SelectClear, SelectContent, SelectInput, SelectEmpty, SelectList, SelectStatus, SelectSelectAll, SelectGroup as SelectGroupPart, SelectGroupLabel, SelectSeparator as SelectSeparatorPart, SelectItem as SelectItemPart, SelectItemIcon, SelectItemText, SelectItemIndicator, SelectArrow } from '@ui-sdk/vue/select'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFieldGroup, FieldGroupReset } from '../composables/useFieldGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { looseToNumber, omitUnsafeAttrs } from '../utils'
import { tv } from '../utils/tv'
import { getAvatarSize, getItemSize } from '../utils/size'
import { getEstimateSize } from '../utils/virtualizer'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

// Booleans UI SDK's root reads default to `undefined`: a `false` is a choice for it, like a controlled closed list
const _props = withDefaults(defineProps<SelectProps<T, M, Mod>>(), {
  open: undefined,
  defaultOpen: undefined,
  multiple: undefined,
  loop: undefined,
  virtualFocus: undefined,
  modal: undefined,
  dismissible: undefined,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
  debug: undefined,
  filter: undefined,
  input: false,
  autofocusDelay: 0
})
const emits = defineEmits<SelectEmits<T, M, Mod>>()
const slots = defineSlots<SelectSlots<T, M, Mod>>()

const props = useComponentProps<SelectProps<T, M, Mod>>('select', _props, theme)
const attrs = useAttrs()

const { t } = useLocale()
const appConfig = useThemeConfig() as Select['AppConfig']
const overrides = useComponentOverrides((ui: Select['AppConfig']['ui']) => ui.select)

// UI SDK's root is overloaded on `multiple`, which a generic `M` can't pick: the forwarded props go untyped
const rootProps: ComputedRef<Record<string, unknown>> = useForwardProps(props, ['modelValue', 'defaultValue', 'multiple', 'open', 'defaultOpen', 'query', 'defaultQuery', 'filter', 'placeholder', 'itemToValue', 'itemToLabel', 'isItemEqualToValue', 'loop', 'virtualFocus', 'modal', 'presentation', 'dismissible', 'readOnly', 'required', 'form', 'autoComplete', 'controller', 'container', 'debug'])
const contentProps = toRef(() => defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8 }) as SelectContentProps)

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

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const avatarSize = computed(() => getAvatarSize(size.value))
const itemSize = computed(() => getItemSize(size.value))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  loading: props.loading,
  highlight: highlight.value,
  leading: isLeading.value || !!props.avatar || !!slots.leading,
  trailing: isTrailing.value || !!slots.trailing,
  fieldGroup: orientation.value,
  multiple: props.multiple
}))

// A prop that is `true` or an object of options, as the options
function optionsOf<O extends object>(prop: boolean | O | undefined): O {
  return (typeof prop === 'object' ? prop : {}) as O
}

// eslint-disable-next-line vue/no-dupe-keys
const clear = computed(() => optionsOf(props.clear))
// eslint-disable-next-line vue/no-dupe-keys
const input = computed(() => optionsOf(props.input))

type Item = SelectItemObject<any>
type Entry = Item | (Omit<SelectGroup<any>, 'items'> & { items: Item[] }) | SelectSeparator

// A string is its own value and label: every item is an object from here on, in the template and in the slots
function toItem(item: Item | string): Item {
  return typeof item === 'string' ? { value: item, label: item } : item
}

function toEntries(entries: readonly SelectItem<any>[] | undefined): Entry[] | undefined {
  return entries?.map(entry => typeof entry === 'object' && entry.type === 'group' ? { ...entry, items: entry.items.map(toItem) } : typeof entry === 'object' && entry.type === 'separator' ? entry : toItem(entry))
}

function flatten(entries: Entry[]) {
  return entries.flatMap(entry => entry.type === 'group' ? entry.items : entry.type === 'separator' ? [] : [entry])
}

// eslint-disable-next-line vue/no-dupe-keys
const items = computed(() => toEntries(props.items) ?? [])
// eslint-disable-next-line vue/no-dupe-keys
const emptyItems = computed(() => toEntries(props.emptyItems))

// The key UI SDK identifies a value by: `itemToValue`, an object's `value` or `id`, or the value itself
function keyOf(value: any): string {
  return props.itemToValue?.(value) ?? String(value !== null && typeof value === 'object' ? value.value ?? value.id : value)
}

// The value and its item, for the trigger slots. UI SDK holds the value while the select is uncontrolled,
// and only its `SelectValue` part reads it, so it's mirrored here from `@value-change`.
const uncontrolled = ref<any>(props.defaultValue ?? (props.multiple ? [] : null))
const value = computed<any>(() => props.modelValue !== undefined ? props.modelValue : uncontrolled.value)

const selectedItem = computed<any>(() => {
  const all = flatten(items.value)
  const find = (selected: unknown) => all.find(item => props.isItemEqualToValue ? props.isItemEqualToValue(item.value, selected as any) : keyOf(item.value) === keyOf(selected))

  if (props.multiple) {
    return (Array.isArray(value.value) ? value.value : []).flatMap(selected => find(selected) ?? [])
  }
  return value.value === null || value.value === undefined ? undefined : find(value.value)
})

function onValueChange(next: any, details: ChangeDetails<SelectValueChangeReason>) {
  emits('valueChange', next, details)
  if (details.canceled) {
    return
  }

  uncontrolled.value = next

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

function onOpenChange(open: boolean, details: ChangeDetails<SelectOpenChangeReason>) {
  emits('openChange', open, details)
  if (details.canceled) {
    return
  }

  emits('update:open', open)

  if (open) {
    emits('focus', new FocusEvent('focus'))
    emitFormFocus()
  } else {
    emits('blur', new FocusEvent('blur'))
    emitFormBlur()
  }
}

function onQueryChange(query: string, details: TextChangeDetails<SelectQueryChangeReason>) {
  emits('queryChange', query, details)
  if (!details.canceled) {
    emits('update:query', query)
  }
}

// What UI SDK says out loud after a search, from the locale
function announce(change: ListAnnouncement) {
  if (props.announcement) {
    return props.announcement(change)
  }
  if (change.type !== 'results') {
    return undefined
  }
  if (change.loading) {
    return t('select.loading')
  }
  return change.count ? t('select.results', { count: change.count }) : t('select.noMatch', { searchTerm: change.query })
}

// Virtualized, the way UI SDK's docs window a list: every item stays in `items`, only the rows in view render,
// each with its `index` and its place from it, and `@highlight` scrolls the list to the row.
// A virtualized list renders one row per item: groups are flattened, and there is no select all option.
const virtual = computed(() => {
  if (!props.virtualize) {
    return
  }
  const options = optionsOf(props.virtualize)
  const described = !!slots['item-description'] || flatten(items.value).some(item => item.description)
  return {
    overscan: options.overscan ?? 4,
    row: options.rowSize ?? getEstimateSize([], size.value ?? 'md', undefined, described)(0)
  }
})

const scroll = ref({ top: 0, height: 0 })
const focused = ref(-1)

function onScroll(event: Event) {
  const el = event.currentTarget as HTMLElement
  scroll.value = { top: el.scrollTop, height: el.clientHeight }
}

// The row that holds the focus, from the position UI SDK writes on it
function onFocusin(event: FocusEvent) {
  focused.value = Number((event.target as HTMLElement).closest('[aria-posinset]')?.getAttribute('aria-posinset') ?? 0) - 1
}

function visibleRows(rows: Item[]) {
  const { overscan, row } = virtual.value!
  // Before the first scroll the list hasn't been measured, render a screen of rows
  const height = scroll.value.height || row * 10
  const start = Math.max(0, Math.floor(scroll.value.top / row) - overscan)
  const end = Math.min(rows.length, Math.ceil((scroll.value.top + height) / row) + overscan)
  const indexes = Array.from({ length: Math.max(0, end - start) }, (_, offset) => start + offset)
  // Scrolled out of view, the focused row stays rendered, in its place: without it the focus drops to the page and the keyboard with it
  if (focused.value >= 0 && focused.value < start) {
    indexes.unshift(focused.value)
  } else if (focused.value >= end && focused.value < rows.length) {
    indexes.push(focused.value)
  }
  return indexes.map(index => ({ item: rows[index]!, index }))
}

function onHighlight(value: any, details: ListHighlightDetails) {
  emits('highlight', value, details)

  const el = listRef.value?.$el as HTMLElement | undefined
  if (!virtual.value || !el || details.index < 0) {
    return
  }
  const { row } = virtual.value
  const top = details.index * row
  if (top < el.scrollTop) {
    el.scrollTop = top
  } else if (top + row > el.scrollTop + el.clientHeight) {
    el.scrollTop = top + row - el.clientHeight
  }
}

// `class` lands on the root. The other attributes land on the trigger, the control a label and an agent address.
const triggerAttrs = computed(() => ({
  ...(labelId.value && !attrs['aria-label'] && !attrs['aria-labelledby'] ? { 'aria-labelledby': labelId.value } : {}),
  ...omitUnsafeAttrs(attrs),
  ...ariaAttrs.value
}))

// `SelectContent` is never inside another component: UI SDK's root looks for it among its children's elements,
// and renders a bare content of its own when it doesn't find it. So the field group is reset inside it.
// Without content, UI SDK's `SelectItemText` renders the label and marks what the search matched: it only gets content with the `item-label` slot.
// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, row?: number }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    row: { type: Number, required: false }
  }
})
const [DefineSelectAllTemplate, ReuseSelectAllTemplate] = createReusableTemplate<{ options: SelectSelectAllProps }>({
  props: {
    options: { type: Object, required: true }
  }
})

const triggerRef = useTemplateRef('triggerRef')
const listRef = useTemplateRef('listRef')

let autofocusTimeoutId: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  autofocusTimeoutId = setTimeout(() => {
    if (props.autofocus) {
      triggerRef.value?.$el?.focus({ focusVisible: true })
    }
  }, props.autofocusDelay)
})
onScopeDispose(() => clearTimeout(autofocusTimeoutId))

defineExpose({
  triggerRef: toRef(() => triggerRef.value?.$el as HTMLButtonElement | undefined),
  listRef: toRef(() => listRef.value?.$el as HTMLElement | undefined)
})
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemTemplate v-slot="{ item, index, row }">
    <SelectItemPart
      v-slot="{ state }"
      :value="item.value"
      :label="item.label"
      :disabled="item.disabled"
      :index="row"
      :style="row !== undefined && virtual ? { position: 'absolute', insetInline: 0, top: `${row * virtual.row}px`, height: `${virtual.row}px` } : undefined"
      :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class] })"
    >
      <slot name="item" :item="item" :index="index" :selected="state.selected" :ui="ui">
        <slot name="item-leading" :item="item" :index="index" :selected="state.selected" :ui="ui">
          <SelectItemIcon v-if="item.icon" :mirror="item.mirror" :class="ui.itemIcon({ class: [props.ui?.itemIcon, item.ui?.itemIcon] })">
            <UIcon :name="item.icon" />
          </SelectItemIcon>
          <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="select-item-leading-avatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar] })" />
          <UChip
            v-else-if="item.chip"
            :size="itemSize"
            inset
            standalone
            v-bind="item.chip"
            data-slot="select-item-leading-chip"
            :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip] })"
          />
        </slot>

        <span data-slot="select-item-wrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
          <SelectItemText v-if="!!slots['item-label']" v-slot="{ state: text }" :class="ui.itemText({ class: [props.ui?.itemText, item.ui?.itemText] })">
            <slot
              name="item-label"
              :item="item"
              :index="index"
              :selected="state.selected"
              :segments="text.segments"
              :matched="text.matched"
            />
          </SelectItemText>
          <SelectItemText v-else :class="ui.itemText({ class: [props.ui?.itemText, item.ui?.itemText] })" />

          <span v-if="item.description || !!slots['item-description']" data-slot="select-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
            <slot name="item-description" :item="item" :index="index" :selected="state.selected">
              {{ item.description }}
            </slot>
          </span>
        </span>

        <span data-slot="select-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
          <slot name="item-trailing" :item="item" :index="index" :selected="state.selected" :ui="ui" />

          <SelectItemIndicator :class="ui.itemIndicator({ class: [props.ui?.itemIndicator, item.ui?.itemIndicator] })">
            <UIcon :name="props.selectedIcon || appConfig.ui.icons.check" />
          </SelectItemIndicator>
        </span>
      </slot>
    </SelectItemPart>
  </DefineItemTemplate>

  <DefineSelectAllTemplate v-slot="{ options }">
    <SelectSelectAll v-slot="{ state }" :class="ui.selectAll({ class: [props.ui?.selectAll, options.class] })">
      <slot name="select-all" :checked="state.checked" :indeterminate="state.indeterminate" :ui="ui">
        {{ options.label ?? t('select.selectAll') }}
      </slot>

      <span data-slot="select-select-all-indicator" :class="ui.selectAllIndicator({ class: props.ui?.selectAllIndicator })">
        <UIcon v-if="state.checked || state.indeterminate" :name="state.checked ? (props.selectedIcon || appConfig.ui.icons.check) : appConfig.ui.icons.minus" />
      </span>
    </SelectSelectAll>
  </DefineSelectAllTemplate>

  <SelectRoot
    v-bind="rootProps"
    :items="items"
    :empty-items="emptyItems"
    :name="name"
    :disabled="disabled"
    :status="props.status ?? (props.loading ? 'loading' : undefined)"
    :announcement="announce"
    @value-change="onValueChange"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
    @query-change="onQueryChange"
    @dismiss-attempt="emits('dismissAttempt', $event)"
    @highlight="onHighlight"
    @load-more="emits('loadMore')"
  >
    <div data-slot="select" :class="ui.root({ class: [props.ui?.root, props.class] })">
      <SelectTrigger
        :id="id"
        ref="triggerRef"
        v-slot="{ state }"
        :class="ui.trigger({ class: props.ui?.trigger })"
        v-bind="triggerAttrs"
      >
        <span v-if="isLeading || !!props.avatar || !!slots.leading" data-slot="select-leading" :class="ui.leading({ class: props.ui?.leading })">
          <slot name="leading" :model-value="value" :item="selectedItem" :open="state.open" :ui="ui">
            <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="select-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
            <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="select-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
          </slot>
        </span>

        <SelectValueIcon v-if="props.valueIcon" :class="ui.valueIcon({ class: props.ui?.valueIcon })" />

        <SelectValue
          v-slot="{ state: selection }"
          :max-labels="props.maxLabels"
          :get-more-label="props.getMoreLabel ?? (count => t('select.more', { count }))"
          :class="ui.value({ class: props.ui?.value })"
        >
          <slot
            :model-value="value"
            :item="selectedItem"
            :open="state.open"
            :label="selection.label"
            :labels="selection.labels"
            :ui="ui"
          >
            {{ selection.placeholder ? (props.placeholder ?? '&nbsp;') : selection.label }}
          </slot>
        </SelectValue>

        <span v-if="isTrailing || !!slots.trailing" data-slot="select-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
          <slot name="trailing" :model-value="value" :item="selectedItem" :open="state.open" :ui="ui">
            <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="select-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
          </slot>
        </span>
      </SelectTrigger>

      <SelectClear v-if="!!props.clear" :keep-mounted="clear.keepMounted" :aria-label="clear.label ?? t('select.clear')" :class="ui.clear({ class: [props.ui?.clear, clear.class] })">
        <UIcon :name="clear.icon || props.clearIcon || appConfig.ui.icons.close" data-slot="select-clear-icon" :class="ui.clearIcon({ class: props.ui?.clearIcon })" />
      </SelectClear>

      <SelectContent :class="ui.content({ class: props.ui?.content })" v-bind="contentProps">
        <FieldGroupReset>
          <slot name="content-top" />

          <div v-if="!!props.input" data-slot="select-input-group" :class="ui.inputGroup({ class: [props.ui?.inputGroup, input.class] })">
            <SelectInput
              :placeholder="input.placeholder ?? t('select.filterPlaceholder')"
              :aria-label="input.label ?? input.placeholder ?? t('select.filterPlaceholder')"
              autocomplete="off"
              :class="ui.input({ class: props.ui?.input })"
            />
            <UIcon v-if="input.icon" :name="input.icon" data-slot="select-input-icon" :class="ui.inputIcon({ class: props.ui?.inputIcon })" />
          </div>

          <SelectEmpty v-slot="{ state }" :class="ui.empty({ class: props.ui?.empty })">
            <slot name="empty" :query="state.query" :loading="state.loading">
              {{ state.query ? t('select.noMatch', { searchTerm: state.query }) : t('select.noData') }}
            </slot>
          </SelectEmpty>

          <SelectList ref="listRef" v-slot="{ state }" :class="ui.list({ class: props.ui?.list })" @scroll="onScroll" @focusin="onFocusin">
            <template v-if="props.multiple && !!props.selectAll && !virtual">
              <ReuseSelectAllTemplate :options="optionsOf(props.selectAll)" />
              <SelectSeparatorPart :class="ui.separator({ class: props.ui?.separator })" />
            </template>

            <div v-if="virtual" :style="{ position: 'relative', height: `${flatten(state.items as Entry[]).length * virtual.row}px` }">
              <ReuseItemTemplate v-for="{ item, index } in visibleRows(flatten(state.items as Entry[]))" :key="keyOf(item.value)" :item="item" :index="index" :row="index" />
            </div>

            <template v-for="(entry, index) in (state.items as Entry[])" v-else :key="index">
              <SelectSeparatorPart v-if="entry.type === 'separator'" :class="ui.separator({ class: [props.ui?.separator, entry.class] })" />

              <SelectGroupPart v-else-if="entry.type === 'group'" :class="ui.group({ class: [props.ui?.group, entry.ui?.group, entry.class] })">
                <SelectGroupLabel v-if="entry.label" :class="ui.groupLabel({ class: [props.ui?.groupLabel, entry.ui?.groupLabel] })">
                  {{ entry.label }}
                </SelectGroupLabel>

                <ReuseSelectAllTemplate v-if="!!entry.selectAll" :options="optionsOf(entry.selectAll)" />

                <ReuseItemTemplate v-for="(item, itemIndex) in entry.items" :key="keyOf(item.value)" :item="item" :index="itemIndex" />
              </SelectGroupPart>

              <ReuseItemTemplate v-else :key="keyOf(entry.value)" :item="entry" :index="index" />
            </template>
          </SelectList>

          <SelectStatus v-if="!!slots.status" v-slot="{ state }" :class="ui.status({ class: props.ui?.status })">
            <slot name="status" :status="state.status" :loading="state.loading" :count="state.count" />
          </SelectStatus>

          <slot name="content-bottom" />

          <SelectArrow v-if="!!props.arrow" :class="ui.arrow({ class: props.ui?.arrow })" />
        </FieldGroupReset>
      </SelectContent>
    </div>
  </SelectRoot>
</template>
