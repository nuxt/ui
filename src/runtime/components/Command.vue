<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ActionDetails, ChangeDetails, TextChangeDetails } from '@ui-sdk/core'
import type { CommandOptions, CommandController, CommandData, CommandActionDetails, CommandValueChangeDetails, CommandQueryChangeReason, CommandPagesChangeReason, CommandStatusState, ListAnnouncement, MatchSegment } from '@ui-sdk/vue/command'
import theme from '../theme/command'
import type { AvatarProps } from './Avatar.vue'
import type { ButtonProps } from './Button.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { LinkProps, LinkPropsKeys } from './Link.vue'
import type { DynamicSlots, MergeTypes, AriaDataAttributes } from '../types/utils'
import type { InputHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Command = ComponentConfig<typeof theme, AppConfig, 'command'>

export type { CommandActionDetails, CommandValueChangeDetails, CommandValueChangeReason, CommandQueryChangeReason, CommandPagesChangeReason, CommandChangeOptions, CommandState, CommandEmptyState, CommandInputState, CommandItemIconState, CommandItemState, CommandItemTextState, CommandListState, CommandShortcutState, CommandStatusState } from '@ui-sdk/vue/command'

/**
 * A command: UI SDK's data command, with the fields Nuxt UI renders. With `to` or `href` it is a link.
 * `TMeta` adds custom fields, like `CommandActionItem<{ id: number }>`. They reach the item slots typed.
 */
export type CommandActionItem<TMeta extends object = {}> = Omit<LinkProps, 'type' | 'raw' | 'custom' | 'ui'> & AriaDataAttributes & {
  'type'?: 'item'
  /** The text of the command, which the search matches. */
  'label'?: string
  /** Identifies the command, and is passed to `@action` when it runs. Unique across the whole list. Defaults to the label. */
  'value'?: string
  /** More words the search matches, like `['preferences']` for Settings. */
  'keywords'?: string[]
  'description'?: string
  /**
   * @IconifyIcon
   */
  'icon'?: IconProps['name']
  /** Flips the icon in right-to-left text, for icons that point a way, like arrows. */
  'mirror'?: boolean
  'avatar'?: AvatarProps
  'chip'?: ChipProps
  /** A keyboard shortcut like `'mod+n'`, where `mod` is Command on Apple platforms and Control elsewhere. Its keys are displayed in the item, and it runs the command while the list is in the page. A command with `items` shows only its chevron. */
  'shortcut'?: string
  /** Keeps the command from running. Arrow keys and the pointer skip it. */
  'disabled'?: boolean
  /** Shows the loading icon. A command is also loading while the Promise its `onSelect` or `@action` returned is pending. */
  'loading'?: boolean
  /** Commands on a page of their own. Choosing this command opens the page, and Backspace in the empty field goes back. */
  'items'?: CommandItem<TMeta>[]
  /** The placeholder of the search field while the page of this command is open. */
  'placeholder'?: string
  /** The accessible name of a row without text, like an icon alone. `aria-*` and `data-*` attributes go to the row. */
  'aria-label'?: string
  /** The name of a slot to render this command with, and `<slot>-leading`, `<slot>-label`, `<slot>-description`, `<slot>-trailing`. */
  'slot'?: string
  /**
   * Runs when the command runs, before `@action`. `event.preventDefault()` skips `@action` and the page. Return a Promise to keep the command pending until it settles.
   * `details.source` says how it was run, like `'mouse'`, `'keyboard'` or `'agent'`.
   */
  'onSelect'?: (event: Event, details: ActionDetails) => unknown
  'class'?: any
  'ui'?: Partial<Pick<Command['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemLeadingChip' | 'itemWrapper' | 'itemText' | 'itemDescription' | 'itemTrailing' | 'itemTrailingIcon' | 'shortcut'>>
} & TMeta

export interface CommandGroup<TMeta extends object = {}> {
  type: 'group'
  /** The heading of the group, which names it. */
  label?: string
  items: CommandItem<TMeta>[]
  class?: any
  ui?: Partial<Pick<Command['slots'], 'group' | 'groupLabel'>>
}

export interface CommandSeparator {
  type: 'separator'
  class?: any
}

/**
 * UI SDK's `CommandData` entry: a string, a command, a group or a separator.
 */
export type CommandItem<TMeta extends object = {}> = string | CommandActionItem<TMeta> | CommandGroup<TMeta> | CommandSeparator

// The commands, at any depth: what the item slots receive. A string is an object there, `{ value, label }`.
type RowOf<I> = I extends string ? CommandActionItem
  : I extends { type: 'separator' } ? never
    : I extends { type: 'group', items: readonly (infer N)[] } ? RowOf<N>
      : I extends { items: readonly (infer N)[] } ? I | RowOf<N>
        : I

/**
 * The search field, a part of the command styled by its theme.
 */
export interface CommandInputProps extends AriaDataAttributes, InputHTMLAttributes {
  placeholder?: string
  /**
   * Set to `false` to hide the icon.
   * @defaultValue appConfig.ui.icons.search
   * @IconifyIcon
   */
  icon?: IconProps['name'] | false
  /** The accessible name of the field. */
  label?: string
  class?: any
}

export interface CommandProps<T extends readonly CommandItem<any>[] = CommandItem<any>[]> extends Omit<CommandOptions, 'value' | 'items' | 'emptyItems' | 'controller' | 'onValueChange' | 'onQueryChange' | 'onPagesChange' | 'onLoadMore'> {
  /** The commands as UI SDK's `CommandData`: strings, commands, `{ type: 'group' }` and `{ type: 'separator' }`. A command with `items` opens a page. */
  items?: T
  /** Commands shown instead of `items` on the first page while the search is empty, like recent or suggested ones. */
  emptyItems?: readonly CommandItem<any>[]
  /** The highlighted command's value. Can be bound with `v-model`. `null` highlights nothing. */
  modelValue?: string | null
  /** Reads and drives the command from anywhere. Create one with `createCommandController()`. */
  controller?: CommandController
  /**
   * Display the search field. Can be an object to pass props to it.
   * Without it, the arrow keys have nothing to move the highlight from.
   * `{ placeholder: t('command.filterPlaceholder'), icon: appConfig.ui.icons.search }`{lang="ts-type"}
   * @defaultValue true
   */
  input?: boolean | CommandInputProps
  /**
   * @defaultValue 'md'
   */
  size?: Command['variants']['size']
  /** Shows the loading icon in the search field, and sets `status` to `'loading'`. */
  loading?: boolean
  /**
   * The icon displayed when loading, and on a pending command.
   * @defaultValue appConfig.ui.icons.loading
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  /**
   * Display a close button in the search field (useful when inside a Dialog for example).
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @emits 'update:open'
   * @defaultValue false
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  /**
   * Display a button in the search field to go back a page.
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue true
   */
  back?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the back button.
   * @defaultValue appConfig.ui.icons.arrowLeft
   * @IconifyIcon
   */
  backIcon?: IconProps['name']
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
  class?: any
  ui?: Command['slots']
}

export interface CommandEmits {
  'update:modelValue': [value: string | null]
  'update:query': [query: string]
  'update:pages': [pages: string[]]
  /** Runs before `update:modelValue`. `details.reason` says why, `details.index` where the command is, and `details.cancel()` stops it. */
  'valueChange': [value: string | null, details: CommandValueChangeDetails]
  'queryChange': [query: string, details: TextChangeDetails<CommandQueryChangeReason>]
  'pagesChange': [pages: string[], details: ChangeDetails<CommandPagesChangeReason>]
  /** Runs when the highlight or scrolling reaches the last command, so the next page can load. */
  'loadMore': []
  /** Runs when the close button is pressed. */
  'update:open': [open: boolean]
}

type ItemSlotProps<I> = {
  item: I
  index: number
  /** Whether the command is a link to the current route. */
  active: boolean
  /** Whether the command is highlighted, by the keyboard, the pointer or typing. */
  highlighted: boolean
  /** Whether the command can't run. */
  disabled: boolean
  /** Whether the Promise the command's `onSelect` or `@action` returned is running. */
  pending: boolean
  /** Why the last run of the command failed, until it runs again. */
  error: unknown
}

type ItemSlotPropsWithUi<I> = { [K in keyof (ItemSlotProps<I> & { ui: Command['ui'] })]: (ItemSlotProps<I> & { ui: Command['ui'] })[K] }

export type CommandSlots<T extends readonly CommandItem<any>[] = CommandItem<any>[], I extends object = Extract<RowOf<T[number]>, object>> = {
  'empty'?(props: { query: string, loading: boolean }): VNode[]
  /** Renders a live region under the list, for loading and result counts. */
  'status'?(props: CommandStatusState): VNode[]
  'footer'?(props: { ui: Command['ui'] }): VNode[]
  'back'?(props: { ui: Command['ui'] }): VNode[]
  'close'?(props: { ui: Command['ui'] }): VNode[]
  'item'?(props: ItemSlotPropsWithUi<I>): VNode[]
  'item-leading'?(props: ItemSlotPropsWithUi<I>): VNode[]
  /** `segments` is the label in pieces, each marked when the search matched it. */
  'item-label'?(props: ItemSlotProps<I> & { segments: MatchSegment[], matched: boolean }): VNode[]
  'item-description'?(props: ItemSlotProps<I>): VNode[]
  'item-trailing'?(props: ItemSlotPropsWithUi<I>): VNode[]
}
& DynamicSlots<MergeTypes<I>, 'label', Omit<ItemSlotProps<I>, 'item'> & { segments: MatchSegment[], matched: boolean }>
& DynamicSlots<MergeTypes<I>, 'description', Omit<ItemSlotProps<I>, 'item'>>
& DynamicSlots<MergeTypes<I>, 'leading' | 'trailing', Omit<ItemSlotProps<I>, 'item'> & { ui: Command['ui'] }>
</script>

<script setup lang="ts" generic="T extends readonly CommandItem<any>[]">
import { computed, mergeProps, useTemplateRef } from 'vue'
import { Command as CommandRoot, CommandInput, CommandEmpty, CommandList, CommandStatus, CommandGroup as CommandGroupPart, CommandGroupLabel, CommandSeparator as CommandSeparatorPart, CommandItem as CommandItemPart, CommandItemIcon, CommandItemText, CommandShortcut, createCommandController } from '@ui-sdk/vue/command'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { getAvatarSize, getItemSize } from '../utils/size'
import { omit } from '../utils'
import { getItemAttrs } from '../utils/attributes'
import { getEstimateSize } from '../utils/virtualizer'
import { useVirtualScroll } from '../composables/useVirtualScroll'
import { pickLinkProps } from '../utils/link'
import { tv } from '../utils/tv'
import { useCommandParts } from '../parts/command'
import ULinkBase from './LinkBase.vue'
import ULink from './Link.vue'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'
import UChip from './Chip.vue'
import UIcon from './Icon.vue'
import UKbd from './Kbd.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CommandProps<T>>(), {
  input: true,
  back: true
})
const emits = defineEmits<CommandEmits>()
const slots = defineSlots<CommandSlots<T>>()

const props = useComponentProps<CommandProps<T>>('command', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Command['AppConfig']
const overrides = useComponentOverrides((ui: Command['AppConfig']['ui']) => ui.command)

const rootProps = useForwardProps(props, ['modelValue', 'defaultValue', 'query', 'defaultQuery', 'pages', 'defaultPages', 'filter', 'autoHighlight', 'loop', 'debug'])

// The back button goes back through UI SDK's own `pop()`: the app's controller, or one of ours
const ownController = createCommandController()
const commandController = computed(() => props.controller ?? ownController)

const avatarSize = computed(() => getAvatarSize(props.size))
const itemSize = computed(() => getItemSize(props.size))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  loading: props.loading
}))

// The parts take the classes of their theme slot from here
useCommandParts(ui, () => props.ui, ['shortcut'])

// A prop that is `true` or an object of options, as the options
function optionsOf<O extends object>(prop: boolean | O | undefined): O {
  return (typeof prop === 'object' ? prop : {}) as O
}

// eslint-disable-next-line vue/no-dupe-keys
const input = computed(() => optionsOf<CommandInputProps>(props.input))

type Entry = Record<string, any>

// A string is its own value and label, and a command without a `value` reports its label:
// every command is an object from here on, in the template, in the slots and for UI SDK, which reads the pages and the shortcuts from it
// A group without commands is left out, so its label doesn't show over an empty list, like one that a search empties
function toEntries(entries: readonly CommandItem<any>[] | undefined): Entry[] | undefined {
  return entries?.flatMap((entry) => {
    if (typeof entry === 'string') {
      return { value: entry, label: entry }
    }
    if (entry.type === 'group') {
      const items = toEntries(entry.items)
      return items?.length ? { ...entry, items } : []
    }
    if (entry.type === 'separator') {
      return entry
    }
    return { ...entry, value: entry.value ?? entry.label, items: toEntries(entry.items) }
  })
}

const entries = computed(() => toEntries(props.items) ?? [])
const emptyEntries = computed(() => toEntries(props.emptyItems))

function find(entries: Entry[] | undefined, value: string): Entry | undefined {
  for (const entry of entries ?? []) {
    if (entry.type === 'separator') {
      continue
    }
    if (entry.type !== 'group' && entry.value === value) {
      return entry
    }
    const found = find(entry.items, value)
    if (found) {
      return found
    }
  }
}

function flatten(entries: Entry[]): Entry[] {
  return entries.flatMap(entry => entry.type === 'group' ? entry.items : entry.type === 'separator' ? [] : [entry])
}

// A pressed command runs its `onSelect`, then the command's `@action`. A shortcut of a command the search
// hides only runs `@action`: the command's `onSelect` runs from there, unless the command just ran it.
let selected = false

function onSelect(item: Entry, event: Event, details: ActionDetails) {
  selected = true
  queueMicrotask(() => selected = false)
  return item.onSelect?.(event, details)
}

function onAction(value: string, details: CommandActionDetails) {
  const item = selected ? undefined : (find(entries.value, value) ?? find(emptyEntries.value, value))
  const results = [item?.onSelect?.(details.event ?? new Event('select'), { source: details.source }), props.onAction?.(value, details)].filter(result => result instanceof Promise)
  return results.length ? Promise.all(results) : undefined
}

// The placeholder of the open page: the one of the command that opened it
function placeholderOf(page: string | null) {
  const command = page === null ? undefined : (find(entries.value, page) ?? find(emptyEntries.value, page))
  return command?.placeholder ?? input.value.placeholder ?? t('command.filterPlaceholder')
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
    return t('command.loading')
  }
  return change.count ? t('command.results', { count: change.count }) : t('command.noMatch', { searchTerm: change.query })
}

function onValueChange(value: string | null, details: CommandValueChangeDetails) {
  emits('valueChange', value, details)
  scrollTo(details.index)
  if (!details.canceled) {
    emits('update:modelValue', value)
  }
}

function onQueryChange(query: string, details: TextChangeDetails<CommandQueryChangeReason>) {
  emits('queryChange', query, details)
  if (!details.canceled) {
    emits('update:query', query)
  }
}

function onPagesChange(pages: string[], details: ChangeDetails<CommandPagesChangeReason>) {
  emits('pagesChange', pages, details)
  if (!details.canceled) {
    emits('update:pages', pages)
  }
}

// UI SDK's `mod+shift+n` as the keys `UKbd` draws, which takes the same names.
function kbds(shortcut: string) {
  return shortcut.split('+')
}

// The slot of a row, or of one of its parts: the `slot` of the item names it, `item` otherwise
function slotName(item: { slot?: string }): 'item'
function slotName(item: { slot?: string }, part: 'leading' | 'trailing'): 'item-leading'
function slotName(item: { slot?: string }, part: 'label'): 'item-label'
function slotName(item: { slot?: string }, part: 'description'): 'item-description'
function slotName(item: { slot?: string }, part?: string) {
  return [item.slot || 'item', part].filter(Boolean).join('-')
}

// Virtualized, the way UI SDK's docs window a list: every command stays in `items`, only the rows in view render,
// each with its `index` and its place from it, and `@value-change` scrolls the list to the row.
// A virtualized list renders one row per command: groups are flattened.
const virtual = computed(() => {
  if (!props.virtualize) {
    return
  }
  const options = optionsOf(props.virtualize)
  const described = !!slots['item-description'] || flatten(entries.value).some(item => item.description)
  return {
    overscan: options.overscan ?? 4,
    row: options.rowSize ?? getEstimateSize([], props.size ?? 'md', undefined, described)(0)
  }
})

const listRef = useTemplateRef('listRef')
// The rows in view, measured once the list renders and when it resizes
const { scroll, onScroll } = useVirtualScroll(() => virtual.value ? listRef.value?.$el as HTMLElement | undefined : undefined)

function visibleRows(rows: Entry[]) {
  const { overscan, row } = virtual.value!
  // Before the list is measured, like on the server, render a screen of rows
  const height = scroll.value.height || row * 10
  const start = Math.max(0, Math.floor(scroll.value.top / row) - overscan)
  const end = Math.min(rows.length, Math.ceil((scroll.value.top + height) / row) + overscan)
  return rows.slice(start, end).map((item, offset) => ({ item, index: start + offset }))
}

function scrollTo(index: number) {
  const el = listRef.value?.$el as HTMLElement | undefined
  if (!virtual.value || !el || index < 0) {
    return
  }
  const { row } = virtual.value
  const top = index * row
  if (top < el.scrollTop) {
    el.scrollTop = top
  } else if (top + row > el.scrollTop + el.clientHeight) {
    el.scrollTop = top + row - el.clientHeight
  }
}

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, active?: boolean, highlighted?: boolean, disabled?: boolean, pending?: boolean, error?: unknown }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    active: Boolean,
    highlighted: Boolean,
    disabled: Boolean,
    pending: Boolean,
    error: null
  }
})
const [DefineRowTemplate, ReuseRowTemplate] = createReusableTemplate<{ item: any, index: number, row?: number }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    row: { type: Number, required: false }
  }
})

defineExpose({
  controller: commandController,
  listRef: computed(() => listRef.value?.$el as HTMLElement | undefined)
})
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemTemplate v-slot="{ item, index, active = false, highlighted = false, disabled = false, pending = false, error }">
    <slot :name="slotName(item)" v-bind="{ item, index, active, highlighted, disabled, pending, error }" :ui="ui">
      <slot :name="slotName(item, 'leading')" v-bind="{ item, index, active, highlighted, disabled, pending, error }" :ui="ui">
        <CommandItemIcon v-if="pending || item.loading" :class="item.ui?.itemIcon" :loading="true">
          <UIcon :name="props.loadingIcon || appConfig.ui.icons.loading" />
        </CommandItemIcon>
        <CommandItemIcon v-else-if="item.icon" :mirror="item.mirror" :class="item.ui?.itemIcon" :active="active" :loading="false">
          <UIcon :name="item.icon" />
        </CommandItemIcon>
        <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="command-item-leading-avatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar] })" />
        <UChip
          v-else-if="item.chip"
          :size="itemSize"
          inset
          standalone
          v-bind="item.chip"
          data-slot="command-item-leading-chip"
          :class="ui.itemLeadingChip({ class: [props.ui?.itemLeadingChip, item.ui?.itemLeadingChip] })"
        />
      </slot>

      <span data-slot="command-item-wrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
        <CommandItemText v-if="!!slots[slotName(item, 'label')]" v-slot="{ state: text }" :class="item.ui?.itemText">
          <slot :name="slotName(item, 'label')" v-bind="{ item, index, active, highlighted, disabled, pending, error }" :segments="text.segments" :matched="text.matched" />
        </CommandItemText>
        <CommandItemText v-else :class="item.ui?.itemText" />

        <span v-if="item.description || !!slots[slotName(item, 'description')]" data-slot="command-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
          <slot :name="slotName(item, 'description')" v-bind="{ item, index, active, highlighted, disabled, pending, error }">
            {{ item.description }}
          </slot>
        </span>
      </span>

      <span v-if="item.items?.length || item.shortcut || !!slots[slotName(item, 'trailing')]" data-slot="command-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
        <slot :name="slotName(item, 'trailing')" v-bind="{ item, index, active, highlighted, disabled, pending, error }" :ui="ui">
          <UIcon v-if="item.items?.length" :name="appConfig.ui.icons.chevronRight" data-slot="command-item-trailing-icon" :class="ui.itemTrailingIcon({ class: [props.ui?.itemTrailingIcon, item.ui?.itemTrailingIcon] })" />
          <CommandShortcut v-else-if="item.shortcut" :class="ui.shortcut({ class: [props.ui?.shortcut, item.ui?.shortcut] })">
            <UKbd v-for="(key, keyIndex) in kbds(item.shortcut)" :key="keyIndex" :size="itemSize" :value="key" />
          </CommandShortcut>
        </slot>
      </span>
    </slot>
  </DefineItemTemplate>

  <DefineRowTemplate v-slot="{ item, index, row }">
    <ULink v-if="item.to || item.href" v-slot="{ active, ...linkProps }" v-bind="pickLinkProps(item)" custom>
      <CommandItemPart
        unstyled
        :value="item.value"
        :label="item.label"
        :keywords="item.keywords"
        :disabled="item.disabled"
        :shortcut="item.shortcut"
        :index="row"
        :on-select="(event: Event, details: ActionDetails) => onSelect(item, event, details)"
      >
        <template #render="{ props: itemProps, state }">
          <ULinkBase
            data-slot="command-item"
            v-bind="mergeProps(linkProps, itemProps)"
            :style="row !== undefined && virtual ? { position: 'absolute', insetInline: 0, top: `${row * virtual.row}px`, height: `${virtual.row}px` } : undefined"
            :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class], active })"
          >
            <ReuseItemTemplate
              :item="item"
              :index="index"
              :active="active"
              :highlighted="state.highlighted"
              :disabled="state.disabled"
              :pending="state.pending"
              :error="state.error"
            />
          </ULinkBase>
        </template>
      </CommandItemPart>
    </ULink>

    <CommandItemPart
      v-else
      v-slot="{ state }"
      v-bind="getItemAttrs(item)"
      :value="item.value"
      :label="item.label"
      :keywords="item.keywords"
      :disabled="item.disabled"
      :shortcut="item.shortcut"
      :index="row"
      :on-select="(event: Event, details: ActionDetails) => onSelect(item, event, details)"
      :style="row !== undefined && virtual ? { position: 'absolute', insetInline: 0, top: `${row * virtual.row}px`, height: `${virtual.row}px` } : undefined"
      :class="[item.ui?.item, item.class]"
      :active="false"
    >
      <ReuseItemTemplate
        :item="item"
        :index="index"
        :highlighted="state.highlighted"
        :disabled="state.disabled"
        :pending="state.pending"
        :error="state.error"
      />
    </CommandItemPart>
  </DefineRowTemplate>

  <CommandRoot
    v-slot="{ state: command }"
    v-bind="{ ...rootProps, ...$attrs }"
    :items="(entries as CommandData)"
    :empty-items="(emptyEntries as CommandData | undefined)"
    :controller="commandController"
    :status="props.status ?? (props.loading ? 'loading' : undefined)"
    :announcement="announce"
    :pending-announcement="props.pendingAnnouncement ?? t('command.pending')"
    :on-action="onAction"
    :class="props.class"
    @value-change="onValueChange"
    @query-change="onQueryChange"
    @pages-change="onPagesChange"
    @load-more="emits('loadMore')"
  >
    <div v-if="!!props.input" data-slot="command-input-group" :class="ui.inputGroup({ class: [props.ui?.inputGroup, input.class] })">
      <CommandInput
        :placeholder="placeholderOf(command.page)"
        :aria-label="input.label ?? input.placeholder ?? t('command.filterPlaceholder')"
        autocomplete="off"
        v-bind="omit(input, ['placeholder', 'icon', 'label', 'class'])"
      />

      <template v-if="command.page !== null && (!!props.back || !!slots.back)">
        <slot name="back" :ui="ui">
          <UButton
            :size="props.size"
            :icon="props.backIcon || appConfig.ui.icons.arrowLeft"
            color="neutral"
            variant="ghost"
            :aria-label="t('command.back')"
            v-bind="optionsOf(props.back)"
            data-slot="command-back"
            :class="ui.back({ class: props.ui?.back })"
            @click="commandController.pop()"
          />
        </slot>
      </template>
      <UIcon v-else-if="props.loading || input.icon !== false" :name="props.loading ? (props.loadingIcon || appConfig.ui.icons.loading) : (input.icon || appConfig.ui.icons.search)" data-slot="command-input-icon" :class="ui.inputIcon({ class: props.ui?.inputIcon })" />

      <template v-if="!!props.close || !!slots.close">
        <slot name="close" :ui="ui">
          <UButton
            v-if="props.close"
            :size="props.size"
            :icon="props.closeIcon || appConfig.ui.icons.close"
            color="neutral"
            variant="ghost"
            :aria-label="t('command.close')"
            v-bind="optionsOf(props.close)"
            data-slot="command-close"
            :class="ui.close({ class: props.ui?.close })"
            @click="emits('update:open', false)"
          />
        </slot>
      </template>
    </div>

    <CommandEmpty v-slot="{ state }">
      <slot name="empty" :query="state.query" :loading="state.loading">
        <template v-if="!state.loading">
          {{ state.query ? t('command.noMatch', { searchTerm: state.query }) : t('command.noData') }}
        </template>
      </slot>
    </CommandEmpty>

    <CommandList ref="listRef" v-slot="{ state }" @scroll="onScroll">
      <div v-if="virtual" :style="{ position: 'relative', height: `${flatten(state.items as Entry[]).length * virtual.row}px` }">
        <ReuseRowTemplate v-for="{ item, index } in visibleRows(flatten(state.items as Entry[]))" :key="item.value" :item="item" :index="index" :row="index" />
      </div>

      <template v-for="(entry, index) in (state.items as Entry[])" v-else :key="entry.type === 'group' ? `group-${entry.label ?? index}` : entry.type === 'separator' ? `separator-${index}` : entry.value">
        <CommandSeparatorPart v-if="entry.type === 'separator'" :class="entry.class" />

        <CommandGroupPart v-else-if="entry.type === 'group'" :class="[entry.ui?.group, entry.class]">
          <CommandGroupLabel v-if="entry.label" :class="entry.ui?.groupLabel">
            {{ entry.label }}
          </CommandGroupLabel>

          <ReuseRowTemplate v-for="(item, itemIndex) in entry.items" :key="item.value" :item="item" :index="Number(itemIndex)" />
        </CommandGroupPart>

        <ReuseRowTemplate v-else :item="entry" :index="index" />
      </template>
    </CommandList>

    <CommandStatus v-if="!!slots.status" v-slot="{ state }">
      <slot name="status" :status="state.status" :loading="state.loading" :count="state.count" />
    </CommandStatus>

    <div v-if="!!slots.footer" data-slot="command-footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" :ui="ui" />
    </div>
  </CommandRoot>
</template>
