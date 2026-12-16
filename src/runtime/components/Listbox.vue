<script lang="ts">
import type { ComputedRef, VNode } from 'vue'
import type { AriaDataAttributes } from '../types/utils'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { ListItem, ListGroup, ListSeparator, ListHighlightDetails, ListboxSharedOptions, ListboxItemState, ListboxValueChangeReason } from '@ui-sdk/vue/listbox'
import theme from '../theme/listbox'
import type { AvatarProps } from './Avatar.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { InputProps } from './Input.vue'
import type { ModelModifiers, ApplyModifiers } from '../types/input'
import type { ComponentConfig } from '../types/tv'

type Listbox = ComponentConfig<typeof theme, AppConfig, 'listbox'>

export type { ListboxValueChangeReason, ListboxChangeOptions, ListboxState, ListboxItemIconState, ListboxItemIndicatorState, ListboxItemState } from '@ui-sdk/vue/listbox'

/**
 * An item of the list: UI SDK's `ListItem` (`value`, `label`, `keywords`, `disabled`), with the fields Nuxt UI renders.
 */
interface ListboxItemBase<V = string> extends ListItem<V>, AriaDataAttributes {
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
  ui?: Partial<Pick<Listbox['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemLeadingChip' | 'itemWrapper' | 'itemLabel' | 'itemDescription' | 'itemTrailing' | 'itemIndicator'>>
}

/**
 * An item with the custom fields `TMeta` adds, like `ListboxItemObject<string, { email: string }>`.
 * They reach the item slots typed.
 */
export type ListboxItemObject<V = string, TMeta extends object = {}> = ListboxItemBase<V> & TMeta

export interface ListboxGroup<V = string, TMeta extends object = {}> extends ListGroup<V, ListboxItemObject<V, TMeta>> {
  class?: any
  ui?: Partial<Pick<Listbox['slots'], 'group' | 'groupLabel'>>
}

export interface ListboxSeparator extends ListSeparator {
  class?: any
}

/**
 * UI SDK's `ListData` entry: a string, an item, a group or a separator.
 */
export type ListboxItem<V = string, TMeta extends object = {}> = (V & string) | ListboxItemObject<V, TMeta> | ListboxGroup<V, TMeta> | ListboxSeparator

type EntryItem<I> = I extends { type: 'group', items: readonly (infer G)[] } ? G : I extends { type: 'separator' } ? never : I
type EntryValue<I> = I extends string ? I : I extends { value: infer V } ? V : never
export type ListboxItemValue<T extends readonly unknown[]> = EntryValue<EntryItem<T[number]>>
export type ListboxModelValue<T extends readonly unknown[], M extends boolean = false> = M extends true ? ListboxItemValue<T>[] : ListboxItemValue<T> | null
// In the slots a string item is an object too, `{ value, label }`
type ToObject<I> = I extends string ? ListboxItemObject<I> : I
type ItemOf<T extends readonly unknown[]> = ToObject<EntryItem<T[number]>>

/**
 * UI SDK's root options that don't depend on `multiple`, with their docs and defaults. The items are ours, for our item
 * type, and the callbacks are emits.
 */
type ListboxRootProps<V> = Omit<ListboxSharedOptions<V>, 'items' | 'onHighlight'>

export interface ListboxProps<T extends readonly ListboxItem<any>[] = ListboxItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends ListboxRootProps<ListboxItemValue<T>> {
  id?: string
  /** The items as UI SDK's `ListData`: strings, items, `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T
  /** The controlled value of the Listbox. Can be bound with `v-model`. `null` selects nothing. */
  modelValue?: ApplyModifiers<ListboxModelValue<T, M>, Mod>
  /** The value of the Listbox when initially rendered, and after a form reset. */
  defaultValue?: ApplyModifiers<ListboxModelValue<T, M>, Mod>
  modelModifiers?: Mod
  /** Whether several items can be selected. The value is then a list, Shift selects ranges, and Ctrl or ⌘ with A selects every item. */
  multiple?: M & boolean
  /**
   * Display a loading message in place of the list.
   */
  loading?: boolean
  /**
   * The icon displayed when loading.
   * @defaultValue appConfig.ui.icons.loading
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  /**
   * The icon displayed when an item is selected.
   * @defaultValue appConfig.ui.icons.check
   * @IconifyIcon
   */
  selectedIcon?: IconProps['name']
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
  color?: Listbox['variants']['color']
  /**
   * @defaultValue 'md'
   */
  size?: Listbox['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  class?: any
  ui?: Listbox['slots']
}

export interface ListboxEmits<T extends readonly ListboxItem<any>[], M extends boolean, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> {
  'update:modelValue': [value: ApplyModifiers<ListboxModelValue<T, M>, Mod>]
  /** Runs before `update:modelValue`. `details.reason` says why, and `details.cancel()` stops it. */
  'valueChange': [value: ListboxModelValue<T, M>, details: ChangeDetails<ListboxValueChangeReason>]
  /** Runs when focus moves to another item, with its index among the items. */
  'highlight': [value: ListboxItemValue<T> | null, details: ListHighlightDetails]
  'change': [event: Event]
}

type ItemSlotProps<I> = { item: I, index: number } & ListboxItemState

export interface ListboxSlots<T extends readonly ListboxItem<any>[] = ListboxItem<any>[], I = ItemOf<T>> {
  'empty'?(props?: {}): VNode[]
  'loading'?(props?: {}): VNode[]
  'item'?(props: ItemSlotProps<I> & { ui: Listbox['ui'] }): VNode[]
  'item-leading'?(props: ItemSlotProps<I> & { ui: Listbox['ui'] }): VNode[]
  'item-label'?(props: ItemSlotProps<I>): VNode[]
  'item-description'?(props: ItemSlotProps<I>): VNode[]
  'item-trailing'?(props: ItemSlotProps<I> & { ui: Listbox['ui'] }): VNode[]
}
</script>

<script setup lang="ts" generic="T extends readonly ListboxItem<any>[], M extends boolean = false, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { computed, ref, useAttrs, useTemplateRef } from 'vue'
import { Listbox as ListboxRoot, ListboxGroup as ListboxGroupPart, ListboxGroupLabel, ListboxSeparator as ListboxSeparatorPart, ListboxItem as ListboxItemPart, ListboxItemIcon, ListboxItemIndicator } from '@ui-sdk/vue/listbox'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { looseToNumber, omitUnsafeAttrs } from '../utils'
import { getItemAttrs } from '../utils/attributes'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { getAvatarSize, getItemSize } from '../utils/size'
import { getEstimateSize } from '../utils/virtualizer'
import { useVirtualScroll } from '../composables/useVirtualScroll'
import { useListboxParts } from '../parts/listbox'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ListboxProps<T, M, Mod>>()
const emits = defineEmits<ListboxEmits<T, M, Mod>>()
const slots = defineSlots<ListboxSlots<T>>()

const props = useComponentProps<ListboxProps<T, M, Mod>>('listbox', _props, theme)
const attrs = useAttrs()

const { t } = useLocale()
const appConfig = useThemeConfig() as Listbox['AppConfig']
const overrides = useComponentOverrides((ui: Listbox['AppConfig']['ui']) => ui.listbox)

const rootProps: ComputedRef<Record<string, unknown>> = useForwardProps(props, ['defaultValue', 'multiple', 'activation', 'deselectable', 'orientation', 'loop', 'virtualFocus', 'keepInView', 'itemToValue', 'isItemEqualToValue', 'readOnly', 'required', 'form', 'controller', 'debug'])

const { emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<InputProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => props.multiple ? [] : null)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const avatarSize = computed(() => getAvatarSize(size.value))
const itemSize = computed(() => getItemSize(size.value))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  size: size.value,
  highlight: highlight.value
}))

// The parts take the classes of their theme slot from here
useListboxParts(ui, () => props.ui)

type Item = ListboxItemObject<any>
type Entry = Item | (Omit<ListboxGroup<any>, 'items'> & { items: Item[] }) | ListboxSeparator

// A string is its own value and label: every item is an object from here on, in the template and in the slots
function toItem(item: Item | string): Item {
  return typeof item === 'string' ? { value: item, label: item } : item
}

function flatten(entries: Entry[]) {
  return entries.flatMap(entry => entry.type === 'group' ? entry.items : entry.type === 'separator' ? [] : [entry])
}

// Loading takes the place of the list: it holds no item meanwhile
const entries = computed<Entry[]>(() => props.loading
  ? []
  : (props.items ?? []).map(entry => typeof entry === 'object' && entry.type === 'group' ? { ...entry, items: entry.items.map(toItem) } : typeof entry === 'object' && entry.type === 'separator' ? entry : toItem(entry as Item | string)))

// The state of a part reads its fields lazily, so `v-bind` would spread nothing: the slots get them copied
function itemState(state: ListboxItemState): ListboxItemState {
  const { highlighted, selected, disabled } = state
  return { highlighted, selected, disabled }
}

// The key UI SDK identifies a value by: `itemToValue`, an object's `value` or `id`, or the value itself
function keyOf(value: any): string {
  return props.itemToValue?.(value) ?? String(value !== null && typeof value === 'object' ? value.value ?? value.id : value)
}

function onValueChange(next: any, details: ChangeDetails<ListboxValueChangeReason>) {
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

// Virtualized, the way UI SDK's docs window a list: every item stays in `items`, only the rows in view render,
// each with its `index` and its place from it, and `@highlight` scrolls the list to the row.
// A virtualized list renders one row per item: groups are flattened.
const virtual = computed(() => {
  if (!props.virtualize) {
    return
  }
  const options = typeof props.virtualize === 'object' ? props.virtualize : {}
  const described = !!slots['item-description'] || flatten(entries.value).some(item => item.description)
  return {
    overscan: options.overscan ?? 4,
    row: options.rowSize ?? getEstimateSize([], size.value ?? 'md', undefined, described)(0)
  }
})

const focused = ref(-1)

// The row that holds the focus, from the position UI SDK writes on it
function onFocusin(event: FocusEvent) {
  focused.value = Number((event.target as HTMLElement).closest('[aria-posinset]')?.getAttribute('aria-posinset') ?? 0) - 1
}

function visibleRows(rows: Item[]) {
  const { overscan, row } = virtual.value!
  // Before the list is measured, like on the server, render a screen of rows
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

const rootRef = useTemplateRef('rootRef')
// The rows in view, measured once the list renders and when it resizes
const { scroll, onScroll } = useVirtualScroll(() => virtual.value ? listElement() : undefined)

// UI SDK's root renders the list and its hidden inputs, so `$el` is the fragment's start anchor: the list follows it
function listElement() {
  let node = rootRef.value?.$el as Node | null | undefined
  while (node && node.nodeType !== Node.ELEMENT_NODE) {
    node = node.nextSibling
  }
  return node as HTMLElement | null | undefined
}

function onHighlight(value: any, details: ListHighlightDetails) {
  emits('highlight', value, details)

  const el = listElement()
  if (!virtual.value || !el || details.index < 0) {
    return
  }
  const { row } = virtual.value
  // The list's padding sits above the first row
  const top = details.index * row + el.clientTop + Number.parseFloat(getComputedStyle(el).paddingTop || '0')
  if (top < el.scrollTop) {
    el.scrollTop = top
  } else if (top + row > el.scrollTop + el.clientHeight) {
    el.scrollTop = top + row - el.clientHeight
  }
}

// The list is the control: a Field's label names it and its error describes it
const rootAttrs = computed(() => ({
  ...omitUnsafeAttrs(attrs)
}))

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, row?: number }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    row: { type: Number, required: false }
  }
})
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemTemplate v-slot="{ item, index, row }">
    <ListboxItemPart
      v-slot="{ state }"
      v-bind="getItemAttrs(item)"
      :value="item.value"
      :label="item.label"
      :disabled="item.disabled"
      :index="row"
      :style="row !== undefined && virtual ? { position: 'absolute', insetInline: 0, top: `${row * virtual.row}px`, height: `${virtual.row}px` } : undefined"
      :class="[item.ui?.item, item.class]"
    >
      <slot name="item" :item="item" :index="index" v-bind="itemState(state)" :ui="ui">
        <slot name="item-leading" :item="item" :index="index" v-bind="itemState(state)" :ui="ui">
          <ListboxItemIcon v-if="item.icon" :mirror="item.mirror" :class="item.ui?.itemIcon">
            <UIcon :name="item.icon" />
          </ListboxItemIcon>
          <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="listbox-item-leading-avatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar] })" />
          <UChip
            v-else-if="item.chip"
            :size="itemSize"
            inset
            standalone
            v-bind="item.chip"
            data-slot="listbox-item-leading-chip"
            :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip] })"
          />
        </slot>

        <span data-slot="listbox-item-wrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
          <span data-slot="listbox-item-label" :class="ui.itemLabel({ class: [props.ui?.itemLabel, item.ui?.itemLabel] })">
            <slot name="item-label" :item="item" :index="index" v-bind="itemState(state)">
              {{ item.label }}
            </slot>
          </span>

          <span v-if="item.description || !!slots['item-description']" data-slot="listbox-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
            <slot name="item-description" :item="item" :index="index" v-bind="itemState(state)">
              {{ item.description }}
            </slot>
          </span>
        </span>

        <span data-slot="listbox-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
          <slot name="item-trailing" :item="item" :index="index" v-bind="itemState(state)" :ui="ui" />

          <ListboxItemIndicator :class="item.ui?.itemIndicator">
            <UIcon :name="props.selectedIcon || appConfig.ui.icons.check" />
          </ListboxItemIndicator>
        </span>
      </slot>
    </ListboxItemPart>
  </DefineItemTemplate>

  <ListboxRoot
    :id="props.id"
    ref="rootRef"
    v-bind="{ ...rootProps, ...rootAttrs }"
    :value="model"
    :items="entries"
    :name="name"
    :disabled="disabled"
    :class="props.class"
    @value-change="onValueChange"
    @highlight="onHighlight"
    @scroll="onScroll"
    @focusin="onFocusin"
  >
    <div v-if="virtual && entries.length" :style="{ position: 'relative', flexShrink: 0, height: `${flatten(entries).length * virtual.row}px` }">
      <ReuseItemTemplate v-for="{ item, index } in visibleRows(flatten(entries))" :key="keyOf(item.value)" :item="item" :index="index" :row="index" />
    </div>

    <template v-for="(entry, index) in entries" v-else :key="index">
      <ListboxSeparatorPart v-if="entry.type === 'separator'" :class="entry.class" />

      <ListboxGroupPart v-else-if="entry.type === 'group'" :class="[entry.ui?.group, entry.class]">
        <ListboxGroupLabel v-if="entry.label" :class="entry.ui?.groupLabel">
          {{ entry.label }}
        </ListboxGroupLabel>

        <ReuseItemTemplate v-for="(item, itemIndex) in entry.items" :key="keyOf(item.value)" :item="item" :index="itemIndex" />
      </ListboxGroupPart>

      <ReuseItemTemplate v-else :key="keyOf(entry.value)" :item="entry" :index="index" />
    </template>
  </ListboxRoot>

  <div v-if="props.loading" data-slot="listbox-loading" :class="ui.loading({ class: [props.ui?.loading, props.class] })">
    <slot name="loading">
      <UIcon :name="props.loadingIcon || appConfig.ui.icons.loading" data-slot="listbox-loading-icon" :class="ui.loadingIcon({ class: props.ui?.loadingIcon })" />
    </slot>
  </div>
  <div v-else-if="!entries.length" data-slot="listbox-empty" :class="ui.empty({ class: [props.ui?.empty, props.class] })">
    <slot name="empty">
      {{ t('listbox.noData') }}
    </slot>
  </div>
</template>
