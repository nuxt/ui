<script lang="ts">
import type { VNode } from 'vue'
import type { AriaDataAttributes, LooseItem } from '../types/utils'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, DismissAttemptDetails, ListHighlightDetails } from '@ui-sdk/core'
import type { ListFilter, TextEditorAdapter, TokenInsert, TriggerAfter, TriggerArgument, TriggerMatch, TriggerRule, TriggerMenuContentProps, TriggerMenuContentState, TriggerMenuDismissReason, TriggerMenuOpenChangeReason, TriggerMenuOptions, TriggerMenuQueryChangeReason, TriggerMenuSelectDetails } from '@ui-sdk/vue/trigger-menu'
import theme from '../theme/trigger-menu'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { AvatarProps } from './Avatar.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { TextareaHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type TriggerMenu = ComponentConfig<typeof theme, AppConfig, 'triggerMenu'>

export type { TriggerMenuSelectDetails, TriggerMenuOpenChangeReason, TriggerMenuQueryChangeReason, TriggerMenuDismissReason, TriggerMenuChangeOptions, TextEditorAdapter, TextRange, TextRect, EditorChange, EditorReplaceOptions, TokenInsert, TriggerArgument, TriggerAfter, TriggerMatch, TriggerRule, TriggerBoundary, TriggerItemsLoader, TriggerMenuContentState, TriggerMenuEmptyState, TriggerMenuHintState, TriggerMenuInputState, TriggerMenuItemIconState, TriggerMenuItemState, TriggerMenuStatusState, TriggerMenuContentProps } from '@ui-sdk/vue/trigger-menu'

/**
 * A suggestion: UI SDK's `TriggerMenuDataItem`, whose value is a string, with the fields Nuxt UI renders.
 */
type TriggerMenuItemBase = AriaDataAttributes & {
  type?: 'item'
  /** Identifies the suggestion, and is what `onSelect` receives. */
  value: string
  /** The text shown, matched by the query and inserted. */
  label: string
  /** More words the query matches, like `['team']` for a channel called general. */
  keywords?: string[]
  disabled?: boolean
  /**
   * After choosing it: `'compose'` closes the menu, `'continue'` keeps it open for the same trigger, and `'submit'` asks the editor to send.
   * @defaultValue 'compose'
   */
  after?: TriggerAfter
  /** Typed arguments asked for in order once it's chosen, like `/status <status>`. */
  arguments?: TriggerArgument[]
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
  ui?: Partial<Pick<TriggerMenu['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemLeadingChip' | 'itemWrapper' | 'itemLabel' | 'itemDescription' | 'itemTrailing'>>
}

/**
 * A suggestion with the custom fields `TMeta` adds, like `TriggerMenuItemObject<{ email: string }>`.
 * They reach the item slots typed.
 */
export type TriggerMenuItemObject<TMeta extends object = {}> = TriggerMenuItemBase & TMeta

export interface TriggerMenuGroup<TMeta extends object = {}> {
  type: 'group'
  /** The heading of the group, which names it. */
  label?: string
  items: LooseItem<TriggerMenuItemObject<TMeta> | string>[]
  class?: any
  ui?: Partial<Pick<TriggerMenu['slots'], 'group' | 'groupLabel'>>
}

export interface TriggerMenuSeparator {
  type: 'separator'
  class?: any
}

/**
 * UI SDK's `ListData` entry: a string, a suggestion, a group or a separator.
 */
export type TriggerMenuItem<TMeta extends object = {}> = LooseItem<string | TriggerMenuItemObject<TMeta> | TriggerMenuGroup<TMeta> | TriggerMenuSeparator>

/**
 * A trigger: UI SDK's `TriggerDefinition`, for Nuxt UI's items.
 */
export interface TriggerMenuTrigger<TMeta extends object = {}> extends TriggerRule {
  /**
   * The kind of token choosing an item inserts, where the editor takes tokens.
   * @defaultValue 'mention'
   */
  type?: string
  /** The suggestions, or a loader given the query and an `AbortSignal`. Loaded items aren't filtered. */
  items?: TriggerMenuItem<TMeta>[] | ((query: string, context: { signal: AbortSignal }) => TriggerMenuItem<TMeta>[] | Promise<TriggerMenuItem<TMeta>[]>)
  /**
   * How typing narrows the items: `'contains'`, `'startsWith'`, a function or `false`.
   * @defaultValue 'contains'
   */
  filter?: ListFilter<string>
  /** How many items show at most, after filtering, like 10 for a long list of people. */
  maxVisible?: number
  /** What replaces the trigger and the query. Defaults to a token where the editor takes tokens, else the trigger, the label and a space. */
  insert?: (item: TriggerMenuItemObject<TMeta>, details: { match: TriggerMatch, arguments: Record<string, string> }) => string | TokenInsert
}

type EntryItem<I> = I extends { type: 'group', items: readonly (infer G)[] } ? G : I extends { type: 'separator' } ? never : I
// In the slots a string item is an object too, `{ value, label }`
type ToObject<I> = I extends string ? TriggerMenuItemObject : I
type ItemsOf<R> = R extends { items?: infer I } ? (I extends readonly (infer E)[] ? E : I extends (...args: any[]) => infer L ? (Awaited<L> extends readonly (infer E)[] ? E : never) : never) : never
type ItemOf<T extends readonly TriggerMenuTrigger<any>[]> = ToObject<EntryItem<ItemsOf<T[number]>>>

/**
 * UI SDK's root options, with their docs and defaults. The triggers and `onSelect` are ours, for our item type,
 * the other callbacks are emits, and the editor and the position have props of their own.
 */
type TriggerMenuRootProps = Omit<TriggerMenuOptions, 'triggers' | 'editor' | 'onOpenChange' | 'onOpenChangeComplete' | 'onQueryChange' | 'onSelect' | 'onHighlight' | 'onDismissAttempt'>

export interface TriggerMenuProps<T extends readonly TriggerMenuTrigger<any>[] = TriggerMenuTrigger<any>[]> extends TriggerMenuRootProps, UseComponentIconsProps, /** @vue-ignore */ Omit<TextareaHTMLAttributes, 'name' | 'placeholder' | 'required' | 'autofocus' | 'disabled' | 'readonly' | 'rows' | 'onSelect'> {
  /** The texts that open the menu, like `@`, `/` or `#`, and what each one lists. */
  triggers: T
  /**
   * Runs when a suggestion, with every required argument, is chosen. Also `@select`. The default insertion follows unless `details.preventDefault()`.
   * Return a Promise to insert the token at once as pending, updated with the `Partial<TokenInsert>` it resolves to and removed if it rejects.
   */
  onSelect?: (value: string, details: Omit<TriggerMenuSelectDetails<string>, 'item'> & { item: ItemOf<T> }) => unknown
  /**
   * The editor the menu reads and writes, for an editor of your own like Tiptap. The menu then renders
   * no textarea, only its content, and `class` lands on the content.
   */
  editor?: TextEditorAdapter
  id?: string
  name?: string
  /** The text of the textarea. Can be bound with `v-model`. */
  modelValue?: string
  /** The text of the textarea when initially rendered. */
  defaultValue?: string
  /** The placeholder text when the textarea is empty. */
  placeholder?: string
  /**
   * The number of rows, and the least it shrinks to with `autoResize`.
   * @defaultValue 3
   */
  rows?: number
  /** The most rows it grows to with `autoResize`, past which it scrolls. */
  maxrows?: number
  /** Grows and shrinks the textarea with its text. */
  autoResize?: boolean
  required?: boolean
  readOnly?: boolean
  disabled?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  /**
   * The content of the suggestions. It opens at the trigger.
   * @defaultValue { side: 'bottom', align: 'start', sideOffset: 8, collisionPadding: 8 }
   */
  content?: TriggerMenuContentProps
  /**
   * @defaultValue 'primary'
   */
  color?: TriggerMenu['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: TriggerMenu['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: TriggerMenu['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  class?: any
  ui?: TriggerMenu['slots']
}

export interface TriggerMenuEmits {
  'update:modelValue': [value: string]
  'update:open': [value: boolean]
  /** Runs before `update:open`. `details.reason` says why, `details.trigger` which trigger, and `details.cancel()` stops it. */
  'openChange': [open: boolean, details: ChangeDetails<TriggerMenuOpenChangeReason> & { trigger: string | null }]
  'openChangeComplete': [open: boolean]
  /** Runs when the text after the trigger changes. `details.argument` names the argument being typed. */
  'queryChange': [query: string, details: ChangeDetails<TriggerMenuQueryChangeReason> & { trigger: string, argument?: string }]
  /** Runs when the highlighted suggestion changes. `details.index` is its row. */
  'highlight': [value: string | null, details: ListHighlightDetails]
  /** Runs when `dismissible` refused a dismissal made on purpose: Escape or an outside press. */
  'dismissAttempt': [details: DismissAttemptDetails<TriggerMenuDismissReason>]
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

type ItemSlotProps<I> = (props: { item: I, index: number, ui: TriggerMenu['ui'] }) => VNode[]

type ContentSlotProps = Pick<TriggerMenuContentState, 'trigger' | 'query' | 'argument' | 'status'>

type BoxSlotProps = (props: {
  modelValue: string
  open: boolean
  ui: TriggerMenu['ui']
}) => VNode[]

export interface TriggerMenuSlots<T extends readonly TriggerMenuTrigger<any>[] = TriggerMenuTrigger<any>[], I = ItemOf<T>> {
  'leading'?: BoxSlotProps
  'default'?: BoxSlotProps
  'trailing'?: BoxSlotProps
  'empty'?(props: { query: string, loading: boolean }): VNode[]
  'item'?: ItemSlotProps<I>
  'item-leading'?: ItemSlotProps<I>
  'item-label'?: ItemSlotProps<I>
  'item-description'?: ItemSlotProps<I>
  'item-trailing'?: ItemSlotProps<I>
  /** `trigger` is the trigger of the match, like `@`, `query` the text after it, and `argument` the argument being typed. */
  'content-top'?: (props: ContentSlotProps) => VNode[]
  'content-bottom'?: (props: ContentSlotProps) => VNode[]
}
</script>

<script setup lang="ts" generic="T extends readonly TriggerMenuTrigger<any>[]">
import { computed, onMounted, onScopeDispose, ref, toRef, useAttrs, useTemplateRef, watch } from 'vue'
import { TriggerMenu as TriggerMenuRoot, TriggerMenuInput, TriggerMenuContent, TriggerMenuEmpty, TriggerMenuStatus, TriggerMenuHint, TriggerMenuList, TriggerMenuGroup as TriggerMenuGroupPart, TriggerMenuGroupLabel, TriggerMenuSeparator as TriggerMenuSeparatorPart, TriggerMenuItem as TriggerMenuItemPart, TriggerMenuItemIcon, createTriggerMenuController } from '@ui-sdk/vue/trigger-menu'
import { Textarea } from '@ui-sdk/vue/textarea'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useButtonGroup, ButtonGroupReset } from '../composables/useButtonGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { omitUnsafeAttrs } from '../utils'
import { getItemAttrs } from '../utils/attributes'
import { isFieldClick } from '../utils/field'
import { tv } from '../utils/tv'
import { getAvatarSize, getItemSize } from '../utils/size'
import { useTriggerMenuParts } from '../parts/trigger-menu'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TriggerMenuProps<T>>(), {
  rows: 3,
  autofocusDelay: 0
})
const emits = defineEmits<TriggerMenuEmits>()
const slots = defineSlots<TriggerMenuSlots<T>>()

const props = useComponentProps<TriggerMenuProps<T>>('triggerMenu', _props, theme)
const attrs = useAttrs()

const { t } = useLocale()
const overrides = useComponentOverrides((ui: TriggerMenu['AppConfig']['ui']) => ui.triggerMenu)

const rootProps = useForwardProps(props, ['open', 'autoHighlight', 'loop', 'shortcut', 'dismissible', 'debug', 'container'])

const { emitFormBlur, emitFormFocus, emitFormInput, emitFormChange, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<TriggerMenuProps<T>>(_props, { deferInputValidation: true })
const { orientation, size: buttonGroupSize } = useButtonGroup<TriggerMenuProps<T>>(_props)
const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

// eslint-disable-next-line vue/no-dupe-keys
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
  autoResize: props.autoResize,
  leading: hasLeading.value,
  trailing: isTrailing.value || !!slots.trailing,
  buttonGroup: orientation.value
}))

// The parts take the classes of their theme slot from here
useTriggerMenuParts(ui, () => props.ui)

type Item = TriggerMenuItemObject
type Entry = Item | (Omit<TriggerMenuGroup, 'items'> & { items: Item[] }) | TriggerMenuSeparator

// A string is its own value and label: every item is an object from here on, in the template and in the slots
function toItem(item: Item | string): Item {
  return typeof item === 'string' ? { value: item, label: item } : item
}

function toEntries(entries: readonly TriggerMenuItem<any>[]): Entry[] {
  return entries.map((entry) => {
    if (typeof entry === 'object' && entry.type === 'group') {
      return { ...entry, items: entry.items.map(toItem) }
    }
    if (typeof entry === 'object' && entry.type === 'separator') {
      return entry
    }
    return toItem(entry)
  })
}

// The triggers UI SDK matches, with every item an object, a loader's too
const sdkTriggers = computed(() => props.triggers.map(({ items, ...trigger }) => ({
  ...trigger,
  items: typeof items === 'function'
    ? async (query: string, context: { signal: AbortSignal }) => toEntries(await items(query, context))
    : items && toEntries(items)
})) as TriggerMenuOptions['triggers'])

// The entries UI SDK keeps for the query, as we gave them
function visible(entries: unknown) {
  return entries as Entry[]
}

// What the slots of an item receive
function itemOf(item: Item, index: number): any {
  return { item, index, ui: ui.value }
}

// The text, for the slots of the box. The textarea itself is a native one, which UI SDK writes to
const text = ref(props.modelValue ?? props.defaultValue ?? '')
watch(() => props.modelValue, (value) => {
  if (value !== undefined && value !== text.value) {
    text.value = value
  }
})

const opened = ref(false)

const box = computed(() => ({ modelValue: text.value, open: props.open ?? opened.value, ui: ui.value }))

const ownController = createTriggerMenuController()
const rootController = computed(() => props.controller ?? ownController)

function onInput(event: Event) {
  text.value = (event.target as HTMLTextAreaElement).value
  emits('update:modelValue', text.value)
  emitFormInput()
}

function onChange(event: Event) {
  emitFormChange()
  emits('change', event)
}

function onFocus(event: FocusEvent) {
  emits('focus', event)
  emitFormFocus()
}

function onBlur(event: FocusEvent) {
  emits('blur', event)
  emitFormBlur()
}

function onOpenChange(open: boolean, details: ChangeDetails<TriggerMenuOpenChangeReason> & { trigger: string | null }) {
  emits('openChange', open, details)
  if (details.canceled) {
    return
  }

  opened.value = open
  emits('update:open', open)
}

// A Promise the `onSelect` prop returns reaches UI SDK, which inserts the token as pending until it settles
function select(value: string, details: TriggerMenuSelectDetails<string>) {
  return props.onSelect?.(value, details as Omit<TriggerMenuSelectDetails<string>, 'item'> & { item: ItemOf<T> }) as Promise<Partial<TokenInsert> | undefined> | undefined
}

// What screen readers hear about the suggestions once typing pauses, from the locale
function statusText(state: { open: boolean, loading: boolean, count: number }) {
  if (state.loading) {
    return t('triggerMenu.loading')
  }
  if (!state.open) {
    return ''
  }
  return state.count ? t('triggerMenu.results', { count: state.count }) : t('triggerMenu.noMatch')
}

// `class` lands on the root, the box. The other attributes land on the textarea, which a label and an agent address.
// With an editor of your own, `class` lands on the content and the other attributes on the list, like an `aria-label`.
const listAttrs = computed(() => props.editor ? omitUnsafeAttrs(attrs) : {})
// UI SDK's Textarea renders the TriggerMenuInput, one element, and sizes it to its text with `autoResize`.
// `rows` and `maxrows` bound it, in lines of its own text, like a UTextarea's
const bounds = computed(() => props.autoResize
  ? {
      minHeight: `calc(${props.rows} * 1lh + 2 * var(--ui-control-py))`,
      maxHeight: props.maxrows ? `calc(${props.maxrows} * 1lh + 2 * var(--ui-control-py))` : undefined
    }
  : undefined)

const inputAttrs = computed(() => ({
  ...omitUnsafeAttrs(attrs),
  ...Object.fromEntries(Object.entries({ id: props.id, name: name.value, disabled: disabled.value }).filter(([, value]) => value !== undefined))
}))

const contentProps = toRef(() => defu(props.content, { side: 'bottom', align: 'start', sideOffset: 8, collisionPadding: 8 }) as TriggerMenuContentProps)

// `any`: the item slots are typed from `triggers`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true }
  }
})

// The state of a part reads its fields lazily, so `v-bind` would spread nothing: the slots get them copied
const [DefineContentTemplate, ReuseContentTemplate] = createReusableTemplate<{ state: TriggerMenuContentState }>({
  props: {
    state: { type: Object, required: true }
  }
})

function contentState(state: TriggerMenuContentState): ContentSlotProps {
  const { trigger, query, argument, status } = state
  return { trigger, query, argument, status }
}

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const listRef = useTemplateRef('listRef')

// The box looks like the textarea, so a click on its padding or on an icon goes to the textarea.
// A control in there keeps its own click, and so does the list, which renders inside the box.
function onRootClick(event: MouseEvent) {
  if (!(event.target as HTMLElement).closest('[data-slot="trigger-menu-content"]') && isFieldClick(event)) {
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
  textareaRef: toRef(() => rootRef.value?.querySelector<HTMLTextAreaElement>('[data-slot="trigger-menu-input"]') ?? undefined),
  listRef: toRef(() => listRef.value?.$el as HTMLElement | undefined)
})
</script>

<!-- `TriggerMenuContent` is never inside another component: UI SDK's root looks for it among its children's elements,
and renders a bare content of its own when it doesn't find it. So the button group is reset inside it, and only what
it holds is a reusable template. -->
<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemTemplate v-slot="{ item, index }">
    <TriggerMenuItemPart
      :value="item.value"
      v-bind="getItemAttrs(item)"
      :label="item.label"
      :keywords="item.keywords"
      :disabled="item.disabled"
      :class="[item.ui?.item, item.class]"
    >
      <slot name="item" v-bind="itemOf(item, index)">
        <slot name="item-leading" v-bind="itemOf(item, index)">
          <TriggerMenuItemIcon v-if="item.icon" :mirror="item.mirror" :class="item.ui?.itemIcon">
            <UIcon :name="item.icon" />
          </TriggerMenuItemIcon>
          <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="trigger-menu-item-leading-avatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar] })" />
          <UChip
            v-else-if="item.chip"
            :size="itemSize"
            inset
            standalone
            v-bind="item.chip"
            data-slot="trigger-menu-item-leading-chip"
            :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip] })"
          />
        </slot>

        <span data-slot="trigger-menu-item-wrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
          <span data-slot="trigger-menu-item-label" :class="ui.itemLabel({ class: [props.ui?.itemLabel, item.ui?.itemLabel] })">
            <slot name="item-label" v-bind="itemOf(item, index)">
              {{ item.label }}
            </slot>
          </span>

          <span v-if="item.description || !!slots['item-description']" data-slot="trigger-menu-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
            <slot name="item-description" v-bind="itemOf(item, index)">
              {{ item.description }}
            </slot>
          </span>
        </span>

        <span v-if="!!slots['item-trailing']" data-slot="trigger-menu-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
          <slot name="item-trailing" v-bind="itemOf(item, index)" />
        </span>
      </slot>
    </TriggerMenuItemPart>
  </DefineItemTemplate>

  <DefineContentTemplate v-slot="{ state: content }">
    <ButtonGroupReset>
      <slot name="content-top" v-bind="contentState(content)" />

      <TriggerMenuEmpty v-if="!!slots.empty" v-slot="{ state }">
        <slot name="empty" :query="state.query" :loading="state.loading" />
      </TriggerMenuEmpty>

      <TriggerMenuList ref="listRef" v-slot="{ state }" v-bind="listAttrs">
        <template v-for="(entry, index) in visible(state.items)" :key="index">
          <TriggerMenuSeparatorPart v-if="entry.type === 'separator'" :class="entry.class" />

          <TriggerMenuGroupPart v-else-if="entry.type === 'group'" :class="[entry.ui?.group, entry.class]">
            <TriggerMenuGroupLabel v-if="entry.label" :class="entry.ui?.groupLabel">
              {{ entry.label }}
            </TriggerMenuGroupLabel>

            <ReuseItemTemplate v-for="(item, itemIndex) in entry.items" :key="item.value" :item="item" :index="itemIndex" />
          </TriggerMenuGroupPart>

          <ReuseItemTemplate v-else :item="entry" :index="index" />
        </template>
      </TriggerMenuList>

      <slot name="content-bottom" v-bind="contentState(content)" />
    </ButtonGroupReset>
  </DefineContentTemplate>

  <TriggerMenuRoot
    v-bind="rootProps"
    :triggers="sdkTriggers"
    :editor="props.editor"
    :status="props.status ?? (props.loading ? 'loading' : undefined)"
    :controller="rootController"
    :pending-announcement="props.pendingAnnouncement ?? t('triggerMenu.pending')"
    :on-select="select"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
    @query-change="(query, details) => emits('queryChange', query, details)"
    @highlight="(value, details) => emits('highlight', value as string | null, details)"
    @dismiss-attempt="emits('dismissAttempt', $event)"
  >
    <div v-if="!props.editor" ref="rootRef" data-slot="trigger-menu" :class="ui.root({ class: [props.ui?.root, props.class] })" @click="onRootClick">
      <Textarea :auto-resize="props.autoResize" :disabled="disabled" :read-only="props.readOnly" :required="props.required">
        <template #render="{ props: field }">
          <TriggerMenuInput
            :value="text"
            :rows="props.rows"
            :placeholder="props.placeholder"
            :style="bounds"
            v-bind="{ ...field, ...inputAttrs }"
            @input="onInput"
            @change="onChange"
            @focus="onFocus"
            @blur="onBlur"
          />
        </template>
      </Textarea>

      <slot v-bind="box" />

      <span v-if="hasLeading" data-slot="trigger-menu-leading" :class="ui.leading({ class: props.ui?.leading })">
        <slot name="leading" v-bind="box">
          <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="trigger-menu-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
          <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="trigger-menu-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
        </slot>
      </span>

      <span v-if="isTrailing || !!slots.trailing" data-slot="trigger-menu-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
        <slot name="trailing" v-bind="box">
          <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="trigger-menu-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
        </slot>
      </span>

      <TriggerMenuHint />

      <TriggerMenuStatus v-slot="{ state }">
        {{ statusText(state) }}
      </TriggerMenuStatus>

      <TriggerMenuContent v-slot="{ state }" v-bind="contentProps">
        <ReuseContentTemplate :state="state" />
      </TriggerMenuContent>
    </div>

    <template v-else>
      <TriggerMenuHint />

      <TriggerMenuStatus v-slot="{ state }">
        {{ statusText(state) }}
      </TriggerMenuStatus>

      <TriggerMenuContent v-slot="{ state }" v-bind="contentProps" :class="props.class">
        <ReuseContentTemplate :state="state" />
      </TriggerMenuContent>
    </template>
  </TriggerMenuRoot>
</template>
