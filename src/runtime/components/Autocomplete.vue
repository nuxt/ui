<script lang="ts">
import type { VNode, StyleValue } from 'vue'
import type { AriaDataAttributes } from '../types/utils'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, DismissAttemptDetails } from '@ui-sdk/core'
import type { ListAnnouncement, ListHighlightDetails, MatchSegment, AutocompleteContentProps, AutocompleteStatusState, AutocompleteValueChangeDetails, AutocompleteOpenChangeReason, AutocompleteDismissReason, AutocompleteSubmitDetails, AutocompleteItemState, AutocompleteOptions } from '@ui-sdk/vue/autocomplete'
import theme from '../theme/autocomplete'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { AvatarProps } from './Avatar.vue'
import type { ButtonProps } from './Button.vue'
import type { LinkProps, LinkPropsKeys } from './Link.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { InputProps } from './Input.vue'
import type { InputHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Autocomplete = ComponentConfig<typeof theme, AppConfig, 'autocomplete'>

export type { AutocompleteValueChangeDetails, AutocompleteSubmitDetails, AutocompleteValueChangeReason, AutocompleteOpenChangeReason, AutocompleteDismissReason, AutocompleteChangeOptions, AutocompleteArrowState, AutocompleteClearState, AutocompleteContentState, AutocompleteEmptyState, AutocompleteInputState, AutocompleteItemIconState, AutocompleteItemState, AutocompleteItemTextState, AutocompleteStatusState, AutocompleteTriggerState, AutocompleteContentProps } from '@ui-sdk/vue/autocomplete'

/**
 * A suggestion: UI SDK's `ListItem`, whose value is a string, with the fields Nuxt UI renders.
 * With `to` or `href` it is a link, which Enter and a click follow.
 */
type AutocompleteItemBase = Omit<LinkProps, 'type' | 'raw' | 'custom' | 'ui'> & AriaDataAttributes & {
  type?: 'item'
  /** Identifies the suggestion. Choosing it fills the input with its `label`. */
  value: string
  /** The text shown, matched by the input's text, and written in the input once chosen. */
  label: string
  /** More words the input's text matches, like `['bug']` for a tag called fix. */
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
  ui?: Partial<Pick<Autocomplete['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemLeadingChip' | 'itemWrapper' | 'itemText' | 'itemDescription' | 'itemTrailing'>>
}

/**
 * A suggestion with the custom fields `TMeta` adds, like `AutocompleteItemObject<{ email: string }>`.
 * They reach the item slots typed.
 */
export type AutocompleteItemObject<TMeta extends object = {}> = AutocompleteItemBase & TMeta

export interface AutocompleteGroup<TMeta extends object = {}> {
  type: 'group'
  /** The heading of the group, which names it. */
  label?: string
  items: (AutocompleteItemObject<TMeta> | string)[]
  class?: any
  ui?: Partial<Pick<Autocomplete['slots'], 'group' | 'groupLabel'>>
}

export interface AutocompleteSeparator {
  type: 'separator'
  class?: any
}

/**
 * UI SDK's `ListData` entry: a string, a suggestion, a group or a separator.
 */
export type AutocompleteItem<TMeta extends object = {}> = string | AutocompleteItemObject<TMeta> | AutocompleteGroup<TMeta> | AutocompleteSeparator

type EntryItem<I> = I extends { type: 'group', items: readonly (infer G)[] } ? G : I extends { type: 'separator' } ? never : I
// In the slots a string item is an object too, `{ value, label }`
type ToObject<I> = I extends string ? AutocompleteItemObject : I
type ItemOf<T extends readonly unknown[]> = ToObject<EntryItem<T[number]>>

/**
 * The clear button: a Button, with its props, and `keepMounted` to keep it in the page while the input is empty.
 */
export interface AutocompleteClearProps extends Partial<Omit<ButtonProps, LinkPropsKeys>> {
  /** Whether the button stays in the page while the input is empty. */
  keepMounted?: boolean
}

/**
 * UI SDK's root options, with their docs and defaults. The value is `modelValue`, the items are ours, for our item
 * type, the callbacks are emits, and the position is in `content`.
 */
type AutocompleteRootProps = Omit<AutocompleteOptions, 'value' | 'defaultValue' | 'items' | 'emptyItems' | 'onValueChange' | 'onOpenChange' | 'onOpenChangeComplete' | 'onSubmit' | 'onHighlight' | 'onLoadMore' | 'onDismissAttempt'>

export interface AutocompleteProps<T extends readonly AutocompleteItem<any>[] = AutocompleteItem<any>[]> extends AutocompleteRootProps, UseComponentIconsProps, /** @vue-ignore */ Omit<InputHTMLAttributes, 'disabled' | 'name' | 'placeholder' | 'autofocus' | 'required' | 'form' | 'size'> {
  id?: string
  /** The suggestions as UI SDK's `ListData`: strings, items, `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T
  /** The controlled text of the Autocomplete. Can be bound with `v-model`. Any text is valid, an empty one is `''`. */
  modelValue?: string
  /** The text of the Autocomplete when initially rendered, and after a form reset. */
  defaultValue?: string
  /** Suggestions shown instead of `items` while the input is empty, like recent searches. */
  emptyItems?: readonly AutocompleteItem<any>[]
  /**
   * Whether Escape, an outside press, focus leaving and a swipe can close the suggestions.
   * @defaultValue true
   */
  dismissible?: boolean
  /** Logs every state change with its reason to the console, in development. */
  debug?: boolean
  /**
   * The content of the suggestions. It is anchored to the box.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: Omit<AutocompleteContentProps, 'container'>
  /**
   * Display an arrow alongside the suggestions. The gap of `content.sideOffset` is then kept between the input and the tip of the arrow.
   * @defaultValue false
   */
  arrow?: boolean
  /** The placeholder text when the input is empty. */
  placeholder?: string
  /**
   * Display a clear button in place of the trigger while there is text to clear.
   * Can be an object to pass props to the [Button](https://ui.nuxt.com/docs/components/button), and `keepMounted`.
   * @defaultValue false
   */
  clear?: boolean | AutocompleteClearProps
  /**
   * The icon displayed in the clear button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  clearIcon?: IconProps['name']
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
  color?: Autocomplete['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: Autocomplete['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Autocomplete['variants']['size']
  /**
   * The icon displayed to open the suggestions.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  class?: any
  ui?: Autocomplete['slots']
}

export interface AutocompleteEmits {
  'update:modelValue': [value: string]
  'update:open': [value: boolean]
  /** Runs before `update:modelValue`. `details.reason` says why, `details.item` is the suggestion chosen, and `details.cancel()` stops it. */
  'valueChange': [value: string, details: AutocompleteValueChangeDetails]
  'openChange': [open: boolean, details: ChangeDetails<AutocompleteOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  /** Runs with the text when Enter is pressed with no suggestion highlighted, or after a choice with `submitOnSelect`. The form submits next, unless `details.event.preventDefault()` is called. */
  'submit': [value: string, details: AutocompleteSubmitDetails]
  'highlight': [value: string | null, details: ListHighlightDetails]
  'loadMore': []
  /** Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe. */
  'dismissAttempt': [details: DismissAttemptDetails<AutocompleteDismissReason>]
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

type ItemSlotProps<I> = (props: { item: I, index: number, ui: Autocomplete['ui'] } & AutocompleteItemState) => VNode[]

type BoxSlotProps = (props: {
  modelValue: string
  open: boolean
  ui: Autocomplete['ui']
}) => VNode[]

export interface AutocompleteSlots<T extends readonly AutocompleteItem<any>[] = AutocompleteItem<any>[], I = ItemOf<T>> {
  'leading'?: BoxSlotProps
  'default'?: BoxSlotProps
  'trailing'?: BoxSlotProps
  'empty'?(props: { query: string, loading: boolean }): VNode[]
  /** Renders a live region under the list, for loading and result counts. */
  'status'?(props: AutocompleteStatusState): VNode[]
  'item'?: ItemSlotProps<I>
  'item-leading'?: ItemSlotProps<I>
  'item-label'?(props: { item: I, index: number, segments: MatchSegment[], matched: boolean } & AutocompleteItemState): VNode[]
  'item-description'?(props: { item: I, index: number } & AutocompleteItemState): VNode[]
  'item-trailing'?: ItemSlotProps<I>
  'content-top'?: (props?: {}) => VNode[]
  'content-bottom'?: (props?: {}) => VNode[]
}
</script>

<script setup lang="ts" generic="T extends readonly AutocompleteItem<any>[]">
import { computed, mergeProps, onMounted, onScopeDispose, ref, toRef, useAttrs, useTemplateRef } from 'vue'
import { Autocomplete as AutocompleteRoot, AutocompleteInput, AutocompleteTrigger, AutocompleteClear, AutocompleteContent, AutocompleteEmpty, AutocompleteStatus, AutocompleteList, AutocompleteGroup as AutocompleteGroupPart, AutocompleteGroupLabel, AutocompleteSeparator as AutocompleteSeparatorPart, AutocompleteItem as AutocompleteItemPart, AutocompleteItemIcon, AutocompleteItemText, AutocompleteArrow, createAutocompleteController } from '@ui-sdk/vue/autocomplete'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useButtonGroup, ButtonGroupReset } from '../composables/useButtonGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { omit, omitUnsafeAttrs } from '../utils'
import { getItemAttrs } from '../utils/attributes'
import { isFieldClick, useModelValue } from '../utils/field'
import { pickLinkProps } from '../utils/link'
import { tv } from '../utils/tv'
import { getAvatarSize, getItemSize } from '../utils/size'
import { getEstimateSize } from '../utils/virtualizer'
import { useVirtualScroll } from '../composables/useVirtualScroll'
import { useAutocompleteParts } from '../parts/autocomplete'
import UIcon from './Icon.vue'
import UButton from './Button.vue'
import UAvatar from './Avatar.vue'
import UChip from './Chip.vue'
import ULink from './Link.vue'
import ULinkBase from './LinkBase.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<AutocompleteProps<T>>(), {
  autofocusDelay: 0
})
const emits = defineEmits<AutocompleteEmits>()
const slots = defineSlots<AutocompleteSlots<T>>()

const props = useComponentProps<AutocompleteProps<T>>('autocomplete', _props, theme)
const attrs = useAttrs()

const { t } = useLocale()
const appConfig = useThemeConfig() as Autocomplete['AppConfig']
const overrides = useComponentOverrides((ui: Autocomplete['AppConfig']['ui']) => ui.autocomplete)

const rootProps = useForwardProps(props, ['defaultValue', 'open', 'defaultOpen', 'filter', 'inlineComplete', 'autoHighlight', 'openOnFocus', 'submitOnSelect', 'loop', 'modal', 'presentation', 'dismissible', 'readOnly', 'required', 'form', 'debug', 'container'])

const { emitFormBlur, emitFormFocus, emitFormInput, emitFormChange, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<InputProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => '')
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

const hasLeading = computed(() => isLeading.value || !!props.avatar || !!slots.leading)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  loading: props.loading,
  highlight: highlight.value,
  leading: hasLeading.value,
  trailing: isTrailing.value || !!slots.trailing,
  buttonGroup: orientation.value
}))

// The parts take the classes of their theme slot from here
useAutocompleteParts(ui, () => props.ui, ['clear'])

// eslint-disable-next-line vue/no-dupe-keys
const clear = computed<AutocompleteClearProps>(() => typeof props.clear === 'object' ? props.clear : {})

type Item = AutocompleteItemObject
type Entry = Item | (Omit<AutocompleteGroup, 'items'> & { items: Item[] }) | AutocompleteSeparator

// A string is its own value and label: every item is an object from here on, in the template and in the slots
function toItem(item: Item | string): Item {
  return typeof item === 'string' ? { value: item, label: item } : item
}

function toEntries(entries: readonly AutocompleteItem<any>[] | undefined): Entry[] | undefined {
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

// What the slots of an item receive. The state of a part reads its fields lazily, so `v-bind` would spread nothing: they are copied
function itemState(state: AutocompleteItemState): AutocompleteItemState {
  const { highlighted, disabled } = state
  return { highlighted, disabled }
}

function itemOf(item: Item, index: number, state: AutocompleteItemState): any {
  return { item, index, ...itemState(state), ui: ui.value }
}

// Kept here for the slots of the box: UI SDK holds them while the autocomplete is uncontrolled
const text = ref(props.defaultValue ?? '')
const opened = ref(!!props.defaultOpen)
const isOpen = computed(() => props.open ?? opened.value)

const box = computed(() => ({ modelValue: model.value ?? text.value, open: isOpen.value, ui: ui.value }))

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

function onValueChange(next: string, details: AutocompleteValueChangeDetails) {
  emits('valueChange', next, details)
  if (details.canceled) {
    return
  }

  text.value = next
  emits('update:modelValue', next)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value: next } }))
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormChange()
    emitFormInput()
  }

  // The matches change, a virtualized list starts over from its first row
  const el = listRef.value?.$el as HTMLElement | undefined
  if (virtualRows.value && el?.scrollTop) {
    el.scrollTop = 0
  }
}

// Moves the focus to the input wherever it renders, a sheet's header included
const ownController = createAutocompleteController()
const rootController = computed(() => props.controller ?? ownController)

function onOpenChange(open: boolean, details: ChangeDetails<AutocompleteOpenChangeReason>) {
  emits('openChange', open, details)
  if (details.canceled) {
    return
  }

  opened.value = open
  emits('update:open', open)
}

function onFocus(event: FocusEvent) {
  emits('focus', event)
  emitFormFocus()
}

function onBlur(event: FocusEvent) {
  emits('blur', event)
  emitFormBlur()
}

// What UI SDK says out loud after typing pauses, from the locale
function announce(change: ListAnnouncement) {
  if (props.announcement) {
    return props.announcement(change)
  }
  // An Autocomplete has no chips to remove, so it only announces results
  if (change.type !== 'results') {
    return
  }
  if (change.loading) {
    return t('autocomplete.loading')
  }
  return change.count ? t('autocomplete.results', { count: change.count }) : t('autocomplete.noMatch', { searchTerm: change.query })
}

// `class` and `style` land on the root, the box. The other attributes land on the input, which a label and an agent address
const inputAttrs = computed(() => ({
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
const [DefineItemContentTemplate, ReuseItemContentTemplate] = createReusableTemplate<{ item: any, index: number, state: AutocompleteItemState }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    state: { type: Object, required: true }
  }
})

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const triggerRef = useTemplateRef('triggerRef')
const listRef = useTemplateRef('listRef')
// The rows in view, measured once the list renders and when it resizes
const { scroll, onScroll } = useVirtualScroll(() => virtualRows.value ? listRef.value?.$el as HTMLElement | undefined : undefined)

// The suggestions are as wide as the box and open against it, whatever the box holds
// The tip of the arrow sticks out of the content by half the diagonal of its square, 7px for the 10px one of the theme:
// the gap is then kept between the input and that tip.
const contentProps = toRef(() => {
  const content = defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8, anchor: rootRef.value }) as AutocompleteContentProps
  return props.arrow ? { ...content, sideOffset: (content.sideOffset ?? 0) + 7 } : content
})

// The style of a row of a virtualized list
function rowStyle(row: number | undefined) {
  return row !== undefined && virtualRows.value ? { position: 'absolute', insetInline: 0, top: `${row * virtualRows.value.row}px`, height: `${virtualRows.value.row}px` } : undefined
}

// The box looks like the input, so a click on its padding, on an icon or on plain leading content goes to the input.
// A control in there keeps its own click, and so does the list, which renders inside the box.
function onRootClick(event: MouseEvent) {
  if (!(event.target as HTMLElement).closest('[data-slot="autocomplete-content"]') && isFieldClick(event)) {
    rootController.value.focus()
  }
}

let autofocusTimeoutId: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  autofocusTimeoutId = setTimeout(() => {
    if (props.autofocus) {
      rootController.value.focus()
    }
  }, props.autofocusDelay)
})
onScopeDispose(() => clearTimeout(autofocusTimeoutId))

defineExpose({
  // The input moves into the header of a sheet while one is open, so it is looked up
  inputRef: toRef(() => rootRef.value?.querySelector<HTMLInputElement>('[data-slot="autocomplete-input"]') ?? undefined),
  triggerRef: toRef(() => triggerRef.value?.$el as HTMLButtonElement | undefined),
  listRef: toRef(() => listRef.value?.$el as HTMLElement | undefined)
})
</script>

<!-- `AutocompleteContent` is never inside another component: UI SDK's root looks for it among its children's elements,
and renders a bare content of its own when it doesn't find it. So the button group is reset inside it. -->
<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemContentTemplate v-slot="{ item, index, state }">
    <slot name="item" v-bind="itemOf(item, index, state)">
      <slot name="item-leading" v-bind="itemOf(item, index, state)">
        <AutocompleteItemIcon v-if="item.icon" :mirror="item.mirror" :class="item.ui?.itemIcon">
          <UIcon :name="item.icon" />
        </AutocompleteItemIcon>
        <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="autocomplete-item-leading-avatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar] })" />
        <UChip
          v-else-if="item.chip"
          :size="itemSize"
          inset
          standalone
          v-bind="item.chip"
          data-slot="autocomplete-item-leading-chip"
          :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip] })"
        />
      </slot>

      <span data-slot="autocomplete-item-wrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
        <AutocompleteItemText v-if="!!slots['item-label']" v-slot="{ state: text }" :class="item.ui?.itemText">
          <slot
            name="item-label"
            :item="item"
            :index="index"
            v-bind="itemState(state)"
            :segments="text.segments"
            :matched="text.matched"
          />
        </AutocompleteItemText>
        <AutocompleteItemText v-else :class="item.ui?.itemText" />

        <span v-if="item.description || !!slots['item-description']" data-slot="autocomplete-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
          <slot name="item-description" :item="item" :index="index" v-bind="itemState(state)">
            {{ item.description }}
          </slot>
        </span>
      </span>

      <span v-if="!!slots['item-trailing']" data-slot="autocomplete-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
        <slot name="item-trailing" v-bind="itemOf(item, index, state)" />
      </span>
    </slot>
  </DefineItemContentTemplate>

  <DefineItemTemplate v-slot="{ item, index, row }">
    <ULink v-if="item.to || item.href" v-slot="linkProps" v-bind="pickLinkProps(item)" custom>
      <AutocompleteItemPart
        unstyled
        v-bind="getItemAttrs(item)"
        :value="item.value"
        :label="item.label"
        :keywords="item.keywords"
        :disabled="item.disabled"
        :index="row"
      >
        <template #render="{ props: itemProps, state }">
          <ULinkBase
            data-slot="autocomplete-item"
            v-bind="mergeProps(linkProps, itemProps)"
            :style="rowStyle(row)"
            :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class] })"
          >
            <ReuseItemContentTemplate :item="item" :index="index" :state="state" />
          </ULinkBase>
        </template>
      </AutocompleteItemPart>
    </ULink>

    <AutocompleteItemPart
      v-else
      v-slot="{ state }"
      v-bind="getItemAttrs(item)"
      :value="item.value"
      :label="item.label"
      :keywords="item.keywords"
      :disabled="item.disabled"
      :index="row"
      :style="rowStyle(row)"
      :class="[item.ui?.item, item.class]"
    >
      <ReuseItemContentTemplate :item="item" :index="index" :state="state" />
    </AutocompleteItemPart>
  </DefineItemTemplate>

  <AutocompleteRoot
    v-bind="rootProps"
    :value="model"
    :items="items"
    :empty-items="emptyItems"
    :name="name"
    :disabled="disabled"
    :status="props.status ?? (props.loading ? 'loading' : undefined)"
    :announcement="announce"
    :controller="rootController"
    @value-change="onValueChange"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
    @submit="(value, details) => emits('submit', value, details)"
    @highlight="(value, details) => { onHighlight(details.index); emits('highlight', value, details) }"
    @load-more="emits('loadMore')"
    @dismiss-attempt="emits('dismissAttempt', $event)"
  >
    <div ref="rootRef" data-slot="autocomplete" :class="ui.root({ class: [props.ui?.root, props.class] })" :style="attrs.style as StyleValue" @click="onRootClick">
      <AutocompleteInput
        :id="props.id"
        :placeholder="props.placeholder"
        v-bind="inputAttrs"
        @focus="onFocus"
        @blur="onBlur"
        @change.stop
      />

      <slot v-bind="box" />

      <span v-if="hasLeading" data-slot="autocomplete-leading" :class="ui.leading({ class: props.ui?.leading })">
        <slot name="leading" v-bind="box">
          <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="autocomplete-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
          <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="autocomplete-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
        </slot>
      </span>

      <AutocompleteClear v-if="!!props.clear && !disabled && !props.readOnly" :keep-mounted="clear.keepMounted">
        <template #render="{ props: clearProps }">
          <UButton
            :icon="props.clearIcon || appConfig.ui.icons.close"
            :size="size"
            color="neutral"
            variant="ghost"
            :aria-label="t('autocomplete.clear')"
            data-slot="autocomplete-clear"
            v-bind="mergeProps(omit(clear, ['keepMounted', 'class']), clearProps)"
            :class="ui.clear({ class: [props.ui?.clear, clear.class] })"
          />
        </template>
      </AutocompleteClear>

      <AutocompleteTrigger v-if="isTrailing || !!slots.trailing" ref="triggerRef" :aria-label="t('autocomplete.trigger')">
        <slot name="trailing" v-bind="box">
          <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="autocomplete-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
        </slot>
      </AutocompleteTrigger>

      <AutocompleteContent v-bind="contentProps">
        <ButtonGroupReset>
          <slot name="content-top" />

          <AutocompleteEmpty v-slot="{ state }">
            <slot name="empty" :query="state.query" :loading="state.loading">
              {{ state.loading ? t('autocomplete.loading') : state.query ? t('autocomplete.noMatch', { searchTerm: state.query }) : t('autocomplete.noData') }}
            </slot>
          </AutocompleteEmpty>

          <AutocompleteList ref="listRef" v-slot="{ state }" @scroll="onScroll">
            <div v-if="virtualRows" :style="{ position: 'relative', height: `${flatten(state.items).length * virtualRows.row}px` }">
              <ReuseItemTemplate v-for="{ item, index } in windowed(state.items)" :key="item.value" :item="item" :index="index" :row="index" />
            </div>

            <template v-for="(entry, index) in visible(state.items)" v-else :key="index">
              <AutocompleteSeparatorPart v-if="entry.type === 'separator'" :class="entry.class" />

              <AutocompleteGroupPart v-else-if="entry.type === 'group'" :class="[entry.ui?.group, entry.class]">
                <AutocompleteGroupLabel v-if="entry.label" :class="entry.ui?.groupLabel">
                  {{ entry.label }}
                </AutocompleteGroupLabel>

                <ReuseItemTemplate v-for="(item, itemIndex) in entry.items" :key="item.value" :item="item" :index="itemIndex" />
              </AutocompleteGroupPart>

              <ReuseItemTemplate v-else :key="entry.value" :item="entry" :index="index" />
            </template>
          </AutocompleteList>

          <AutocompleteStatus v-if="!!slots.status" v-slot="{ state }">
            <slot name="status" :status="state.status" :loading="state.loading" :count="state.count" />
          </AutocompleteStatus>

          <slot name="content-bottom" />

          <AutocompleteArrow v-if="!!props.arrow" />
        </ButtonGroupReset>
      </AutocompleteContent>
    </div>
  </AutocompleteRoot>
</template>
