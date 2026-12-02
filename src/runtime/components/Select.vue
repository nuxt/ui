<script lang="ts">
import type { ComputedRef, PropType, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, TextChangeDetails } from '@ui-sdk/core'
import type { ListFilter, ListAnnouncement, ListHighlightDetails, SelectContentProps, SelectValueChangeReason, SelectOpenChangeReason, SelectQueryChangeReason } from '@ui-sdk/vue/select'
import { createVirtualizer } from '@ui-sdk/core'
import { defineComponent, getCurrentInstance, h, onBeforeUnmount, onMounted, shallowRef, watch, computed, onScopeDispose, ref, toRef, useAttrs, useTemplateRef } from 'vue'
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
 * An item of the list: UI SDK's `ListItem`, with the fields Nuxt UI renders.
 */
interface SelectItemBase<V = string> {
  type?: 'item'
  /** Identifies the item and is what choosing it reports. A string, or any value with `itemToValue`. */
  value: V
  /** The text shown, matched by typeahead and the search, and shown in the trigger once chosen. */
  label: string
  /** More words the search matches, like `['team']` for a plan called Pro. */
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
  ui?: Partial<Pick<Select['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemLeadingChip' | 'itemWrapper' | 'itemText' | 'itemDescription' | 'itemTrailing' | 'itemIndicator'>>
}

/**
 * An item with the custom fields `TMeta` adds, like `SelectItemObject<string, { email: string }>`.
 * They reach the item slots typed.
 */
export type SelectItemObject<V = string, TMeta extends object = {}> = SelectItemBase<V> & TMeta

export interface SelectGroup<V = string, TMeta extends object = {}> {
  type: 'group'
  /** The heading of the group, which names it. */
  label?: string
  items: (SelectItemObject<V, TMeta> | (V & string))[]
  class?: any
  ui?: Partial<Pick<Select['slots'], 'group' | 'groupLabel'>>
}

export interface SelectSeparator {
  type: 'separator'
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
export interface SelectClearProps {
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

export interface SelectProps<T extends readonly SelectItem<any>[] = SelectItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends UseComponentIconsProps, /** @vue-ignore */ Omit<ButtonHTMLAttributes, 'type' | 'disabled' | 'name' | 'placeholder' | 'autocomplete' | 'form'> {
  id?: string
  /** The items as UI SDK's `ListData`: strings, items, `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T
  /** The controlled value of the Select. Can be bound with `v-model`. `null` selects nothing. */
  modelValue?: ApplyModifiers<SelectModelValue<T, M>, Mod>
  /** The value of the Select when initially rendered, and after a form reset. */
  defaultValue?: ApplyModifiers<SelectModelValue<T, M>, Mod>
  modelModifiers?: Mod
  /** Whether several items can be selected. The value is then a list, and the list stays open as items toggle. */
  multiple?: M & boolean
  /** Whether the list is open. Can be bound with `v-model:open`. */
  open?: boolean
  /** Whether the list starts open, when uncontrolled. */
  defaultOpen?: boolean
  /** The text in the search field. Can be bound with `v-model:query`. Closing the list empties it. */
  query?: string
  /** The search field's text at first, when uncontrolled. */
  defaultQuery?: string
  /**
   * How the search field narrows the list: `'contains'`, `'startsWith'`, a function of the item and the text, or `false`
   * to keep every item, for results a server already filtered.
   * @defaultValue 'contains'
   */
  filter?: ListFilter<SelectItemValue<T>>
  /**
   * Display a search field in the list. Can be an object to pass props to it.
   * `{ placeholder: t('select.filterPlaceholder') }`{lang="ts-type"}
   * @defaultValue false
   */
  input?: boolean | SelectInputProps
  /** Items shown instead of `items` while the search field is empty, like recent choices. */
  emptyItems?: T
  /** Whether results are loading or failed. Sets `aria-busy` on the list while loading. */
  status?: 'idle' | 'loading' | 'error'
  /** What screen readers hear after typing pauses in the search field. */
  announcement?: (change: ListAnnouncement) => string | null | undefined
  /** The text the trigger shows while nothing is selected. */
  placeholder?: string
  /** The string an item's value submits as and is identified by, for object values. */
  itemToValue?: (value: SelectItemValue<T>) => string
  /** The text a value shows in the trigger, for values whose item isn't in `items`. */
  itemToLabel?: (value: SelectItemValue<T>) => string
  /** Whether an item's value is the selected value, for object values that aren't the same object. */
  isItemEqualToValue?: (itemValue: SelectItemValue<T>, value: SelectItemValue<T>) => boolean
  /**
   * Whether arrow keys wrap from the last item to the first.
   * @defaultValue true
   */
  loop?: boolean
  /**
   * `'pointer'`: an outside press only closes the list. `true`: also locks scroll and makes the rest of the page inert.
   * `false`: outside presses reach what they hit.
   * @defaultValue 'pointer'
   */
  modal?: boolean | 'pointer'
  /**
   * How the list presents. `'sheet'` slides it up from the bottom of the screen, `'auto'` does that on small touch screens.
   * @defaultValue 'popover'
   */
  presentation?: 'popover' | 'sheet' | 'auto'
  /**
   * Whether Escape, an outside press, focus leaving and a swipe can close the list.
   * @defaultValue true
   */
  dismissible?: boolean
  disabled?: boolean
  /** Keeps the select focusable and its value submitted, but stops changes. */
  readOnly?: boolean
  required?: boolean
  name?: string
  /** The id of a form to belong to, when the select isn't inside that form. */
  form?: string
  /** A hint for the browser's autofill, like `'country'`. */
  autoComplete?: string
  /** Renders the list into this element instead of in place. */
  container?: Element | DocumentFragment | null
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
   * Can be an object: `{ icon, label, class }`.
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
   * Render only the rows in view, for large lists. Groups are flattened.
   * @defaultValue false
   */
  virtualize?: boolean | {
    /**
     * Number of rows rendered past each edge.
     * @defaultValue 4
     */
    overscan?: number
    /**
     * Estimated size of each row, in pixels, or a function of its index.
     */
    estimateSize?: number | ((index: number) => number)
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
  'openChange': [open: boolean, details: ChangeDetails<SelectOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'queryChange': [query: string, details: TextChangeDetails<SelectQueryChangeReason>]
  'highlight': [value: SelectItemValue<T> | null, details: ListHighlightDetails]
  'loadMore': []
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

type ItemSlotProps<I> = (props: { item: I, index: number, selected: boolean, ui: Select['ui'] }) => VNode[]

type TriggerSlotProps<T extends readonly SelectItem<any>[], M extends boolean, Mod extends Omit<ModelModifiers, 'lazy'>> = (props: {
  modelValue: ApplyModifiers<SelectModelValue<T, M>, Mod>
  item: M extends true ? ItemOf<T>[] : ItemOf<T> | undefined
  open: boolean
  ui: Select['ui']
}) => VNode[]

export interface SelectSlots<T extends readonly SelectItem<any>[] = SelectItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>, I = ItemOf<T>> {
  'leading'?: TriggerSlotProps<T, M, Mod>
  'default'?: TriggerSlotProps<T, M, Mod>
  'trailing'?: TriggerSlotProps<T, M, Mod>
  'empty'?(props: { query: string, loading: boolean }): VNode[]
  'item'?: ItemSlotProps<I>
  'item-leading'?: ItemSlotProps<I>
  'item-label'?(props: { item: I, index: number, selected: boolean }): VNode[]
  'item-description'?(props: { item: I, index: number, selected: boolean }): VNode[]
  'item-trailing'?: ItemSlotProps<I>
  'content-top'?: (props?: {}) => VNode[]
  'content-bottom'?: (props?: {}) => VNode[]
}

type VirtualRow = ReturnType<ReturnType<typeof createVirtualizer>['items']>[number]

// Windows the rows with `createVirtualizer`, the way UI SDK's virtualized lists do: the list keeps
// every item in `state.items`, each rendered row gets its `index`, and `@highlight` scrolls to the row.
// The list part is the scroller.
const SelectVirtualRows = defineComponent({
  name: 'SelectVirtualRows',
  props: {
    count: { type: Number, required: true },
    estimate: { type: Function as PropType<(index: number) => number>, required: true },
    overscan: Number,
    highlighted: { type: Number, default: -1 }
  },
  setup(props, { slots }) {
    const instance = getCurrentInstance()
    const rows = shallowRef<VirtualRow[]>([])
    const size = shallowRef(0)
    const virtualizer = createVirtualizer({
      count: () => props.count,
      estimate: index => props.estimate(index),
      overscan: props.overscan,
      // The highlighted row holds the focus in a plain select, keep it rendered
      keep: () => props.highlighted >= 0 ? [props.highlighted] : []
    })
    const sync = () => {
      rows.value = virtualizer.items()
      size.value = virtualizer.size()
    }
    let disconnect: (() => void) | undefined
    let unsubscribe: (() => void) | undefined
    onMounted(() => {
      const scroller = (instance?.proxy?.$el as HTMLElement | undefined)?.parentElement
      if (scroller) {
        disconnect = virtualizer.connect(scroller)
      }
      unsubscribe = virtualizer.subscribe(sync)
      sync()
    })
    onBeforeUnmount(() => {
      unsubscribe?.()
      disconnect?.()
    })
    watch(() => props.count, () => {
      virtualizer.refresh()
      sync()
    })
    watch(() => props.highlighted, (index) => {
      if (index >= 0) {
        virtualizer.scrollToIndex(index, { align: 'auto' })
      }
    })

    return () => h('div', { style: { position: 'relative', height: `${size.value}px` } }, rows.value.map(row => slots.default?.({
      index: row.index,
      key: row.key,
      style: { position: 'absolute', top: 0, insetInline: 0, transform: `translateY(${row.start}px)` },
      measure: (el: any) => virtualizer.measure(row.index, (el?.$el ?? el) as HTMLElement)
    })))
  }
})
</script>

<script setup lang="ts" generic="T extends readonly SelectItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { Select as SelectRoot, SelectTrigger, SelectValue, SelectClear, SelectContent, SelectInput, SelectEmpty, SelectList, SelectGroup as SelectGroupPart, SelectGroupLabel, SelectSeparator as SelectSeparatorPart, SelectItem as SelectItemPart, SelectItemIcon, SelectItemText, SelectItemIndicator, SelectArrow } from '@ui-sdk/vue/select'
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

// The props UI SDK's root takes as they are. Booleans default to `undefined`: a `false` is a choice for UI SDK,
// like a controlled closed list.
const _props = withDefaults(defineProps<SelectProps<T, M, Mod>>(), {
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
const rootProps: ComputedRef<Record<string, unknown>> = useForwardProps(props, ['modelValue', 'defaultValue', 'multiple', 'open', 'defaultOpen', 'query', 'defaultQuery', 'filter', 'placeholder', 'itemToValue', 'itemToLabel', 'isItemEqualToValue', 'loop', 'modal', 'presentation', 'dismissible', 'readOnly', 'required', 'form', 'autoComplete', 'container'])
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
// eslint-disable-next-line vue/no-dupe-keys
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

// eslint-disable-next-line vue/no-dupe-keys
const clear = computed<SelectClearProps>(() => typeof props.clear === 'object' ? props.clear : {})
// eslint-disable-next-line vue/no-dupe-keys
const input = computed<SelectInputProps>(() => typeof props.input === 'object' ? props.input : {})

type Item = SelectItemObject<any>
type Entry = Item | (Omit<SelectGroup<any>, 'items'> & { items: Item[] }) | SelectSeparator

// A string is its own value and label: every item is an object from here on, in the template and in the slots
function toItem(item: Item | string): Item {
  return typeof item === 'string' ? { value: item, label: item } : item
}

function toEntries(entries: readonly SelectItem<any>[] | undefined): Entry[] | undefined {
  return entries?.map(entry => typeof entry === 'object' && entry.type === 'group' ? { ...entry, items: entry.items.map(toItem) } : typeof entry === 'object' && entry.type === 'separator' ? entry : toItem(entry))
}

// What UI SDK hands back in the list: the same entries, the ones the search keeps
function visible(entries: unknown) {
  return entries as Entry[]
}

// A virtualized list renders one row per item, groups flattened
function flatten(entries: unknown) {
  return (entries as Entry[]).flatMap(entry => entry.type === 'group' ? entry.items : entry.type === 'separator' ? [] : [entry])
}

const virtualizeOptions = computed(() => {
  if (!props.virtualize) {
    return false
  }
  const options = typeof props.virtualize === 'object' ? props.virtualize : {}
  const estimateSize = options.estimateSize
  return {
    overscan: options.overscan,
    estimate: typeof estimateSize === 'function' ? estimateSize : typeof estimateSize === 'number' ? () => estimateSize : undefined
  }
})

function estimateOf(rows: Item[]) {
  return virtualizeOptions.value && virtualizeOptions.value.estimate
    ? virtualizeOptions.value.estimate
    : getEstimateSize(rows, size.value ?? 'md', 'description', !!slots['item-description'])
}

// The row UI SDK highlights, for the virtualizer to bring into view
const highlighted = ref(-1)

// eslint-disable-next-line vue/no-dupe-keys
const items = computed(() => toEntries(props.items) ?? [])
// eslint-disable-next-line vue/no-dupe-keys
const emptyItems = computed(() => toEntries(props.emptyItems))

// The key UI SDK identifies a value by: `itemToValue`, an object's `value` or `id`, or the value itself
function keyOf(value: any): string {
  return props.itemToValue?.(value) ?? String(value !== null && typeof value === 'object' ? value.value ?? value.id : value)
}

// The value and its item, for the trigger slots. Kept here too, UI SDK holds it while the select is uncontrolled.
const uncontrolled = ref<any>(props.defaultValue ?? (props.multiple ? [] : null))
const value = computed<any>(() => props.modelValue !== undefined ? props.modelValue : uncontrolled.value)

const selectedItem = computed<any>(() => {
  const all = items.value.flatMap(entry => entry.type === 'group' ? entry.items : entry.type === 'separator' ? [] : [entry])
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

// `class` lands on the root. The other attributes land on the trigger, the control a label and an agent address.
const triggerAttrs = computed(() => ({
  ...(labelId.value && !attrs['aria-label'] && !attrs['aria-labelledby'] ? { 'aria-labelledby': labelId.value } : {}),
  ...omitUnsafeAttrs(attrs),
  ...ariaAttrs.value
}))

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, row?: number, style?: Record<string, any>, measure?: (el: any) => void }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    row: { type: Number, required: false },
    style: { type: Object, required: false },
    measure: { type: Function as PropType<(el: any) => void>, required: false }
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
  <DefineItemTemplate v-slot="{ item, index, row, style, measure }">
    <SelectItemPart
      v-slot="{ state }"
      :ref="measure"
      :value="item.value"
      :label="item.label"
      :disabled="item.disabled"
      :index="row"
      :style="style"
      :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class] })"
    >
      <slot name="item" :item="item" :index="index" :selected="state.selected" :ui="ui">
        <slot name="item-leading" :item="item" :index="index" :selected="state.selected" :ui="ui">
          <SelectItemIcon v-if="item.icon" :class="ui.itemIcon({ class: [props.ui?.itemIcon, item.ui?.itemIcon] })">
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
          <SelectItemText :class="ui.itemText({ class: [props.ui?.itemText, item.ui?.itemText] })">
            <slot name="item-label" :item="item" :index="index" :selected="state.selected">
              {{ item.label }}
            </slot>
          </SelectItemText>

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
    @highlight="(value, details) => { highlighted = details.index; emits('highlight', value, details) }"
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

        <SelectValue v-slot="{ state: selection }" :class="ui.value({ class: props.ui?.value })">
          <slot :model-value="value" :item="selectedItem" :open="state.open" :ui="ui">
            {{ selection.placeholder ? (props.placeholder ?? '&nbsp;') : selection.label }}
          </slot>
        </SelectValue>

        <span v-if="isTrailing || !!slots.trailing" data-slot="select-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
          <slot name="trailing" :model-value="value" :item="selectedItem" :open="state.open" :ui="ui">
            <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="select-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
          </slot>
        </span>
      </SelectTrigger>

      <SelectClear v-if="!!props.clear" :aria-label="clear.label ?? t('select.clear')" :class="ui.clear({ class: [props.ui?.clear, clear.class] })">
        <UIcon :name="clear.icon || props.clearIcon || appConfig.ui.icons.close" data-slot="select-clear-icon" :class="ui.clearIcon({ class: props.ui?.clearIcon })" />
      </SelectClear>

      <FieldGroupReset>
        <SelectContent :class="ui.content({ class: props.ui?.content })" v-bind="contentProps">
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

          <SelectList ref="listRef" v-slot="{ state }" :class="ui.list({ class: props.ui?.list })">
            <SelectVirtualRows
              v-if="virtualizeOptions"
              :count="flatten(state.items).length"
              :estimate="estimateOf(flatten(state.items))"
              :overscan="virtualizeOptions.overscan"
              :highlighted="highlighted"
            >
              <template #default="{ index, key, style, measure }">
                <ReuseItemTemplate
                  :key="key"
                  :item="flatten(state.items)[index]!"
                  :index="index"
                  :row="index"
                  :style="style"
                  :measure="measure"
                />
              </template>
            </SelectVirtualRows>

            <template v-for="(entry, index) in visible(state.items)" v-else :key="index">
              <SelectSeparatorPart v-if="entry.type === 'separator'" :class="ui.separator({ class: [props.ui?.separator, entry.class] })" />

              <SelectGroupPart v-else-if="entry.type === 'group'" :class="ui.group({ class: [props.ui?.group, entry.ui?.group, entry.class] })">
                <SelectGroupLabel v-if="entry.label" :class="ui.groupLabel({ class: [props.ui?.groupLabel, entry.ui?.groupLabel] })">
                  {{ entry.label }}
                </SelectGroupLabel>

                <ReuseItemTemplate v-for="(item, itemIndex) in entry.items" :key="keyOf(item.value)" :item="item" :index="itemIndex" />
              </SelectGroupPart>

              <ReuseItemTemplate v-else :key="keyOf(entry.value)" :item="entry" :index="index" />
            </template>
          </SelectList>

          <slot name="content-bottom" />

          <SelectArrow v-if="!!props.arrow" :class="ui.arrow({ class: props.ui?.arrow })" />
        </SelectContent>
      </FieldGroupReset>
    </div>
  </SelectRoot>
</template>
