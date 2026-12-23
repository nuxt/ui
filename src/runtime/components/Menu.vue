<script lang="ts">
import type { PropType, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ActionDetails, ChangeDetails, DismissAttemptDetails } from '@ui-sdk/core'
import type { MenuData, MenuOptions, MenuController, MenuTriggerProps, MenuContextTriggerProps, MenuContentProps, MenuActionDetails, MenuCheckedChangeDetails, MenuCheckedChangeReason, MenuValueChangeDetails, MenuValueChangeReason, MenuOpenChangeReason, MenuPayloadChangeReason, MenuDismissReason } from '@ui-sdk/vue/menu'
import theme from '../theme/menu'
import type { AvatarProps } from './Avatar.vue'
import type { IconProps } from './Icon.vue'
import type { LinkProps } from './Link.vue'
import type { DynamicSlots, MergeTypes, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Menu = ComponentConfig<typeof theme, AppConfig, 'menu'>

export type { MenuActionDetails, MenuCheckedChangeDetails, MenuValueChangeDetails, MenuCheckedChangeReason, MenuValueChangeReason, MenuOpenChangeReason, MenuPayloadChangeReason, MenuDismissReason, MenuOpenOptions, MenuFinalFocus, MenuArrowState, MenuCheckboxItemState, MenuContentState, MenuContextTriggerState, MenuItemIconState, MenuItemIndicatorState, MenuItemState, MenuRadioGroupState, MenuRadioItemState, MenuTriggerState, MenuTriggerProps, MenuContextTriggerProps, MenuContentProps } from '@ui-sdk/vue/menu'

/**
 * What Nuxt UI renders on a row, next to the fields of UI SDK's `MenuData`.
 */
interface MenuRow extends AriaDataAttributes {
  'description'?: string
  /**
   * @IconifyIcon
   */
  'icon'?: IconProps['name']
  /** Flips the icon in right-to-left text, for icons that point a way, like arrows. */
  'mirror'?: boolean
  'avatar'?: AvatarProps
  'color'?: Menu['variants']['color']
  /** The accessible name of a row without text, like an icon alone. `aria-*` and `data-*` attributes go to the row. */
  'aria-label'?: string
  /** The name of a slot to render this row with, and `<slot>-leading`, `<slot>-label`, `<slot>-description`, `<slot>-trailing`. */
  'slot'?: string
  'class'?: any
  'ui'?: Partial<Pick<Menu['slots'], 'item' | 'itemIcon' | 'itemLeadingAvatar' | 'itemWrapper' | 'itemLabel' | 'itemLabelExternalIcon' | 'itemDescription' | 'itemTrailing' | 'itemTrailingIcon' | 'shortcut' | 'itemIndicator'>>
}

/**
 * An action: UI SDK's item, with the fields Nuxt UI renders. With `to` or `href` it is a link.
 * `TMeta` adds custom fields, like `MenuActionItem<{ id: number }>`. They reach the item slots typed.
 */
export type MenuActionItem<TMeta extends object = {}> = MenuRow & Omit<LinkProps, 'type' | 'raw' | 'custom' | 'ui'> & {
  type?: 'item'
  /** The text of the item, which typeahead matches. */
  label?: string
  /** Passed to `@action` when the item runs. Defaults to the label. */
  value?: string
  /** Keeps the item focusable but stops it from running. */
  disabled?: boolean
  /** Styles the item as dangerous, like Delete. Sets `data-destructive`. */
  destructive?: boolean
  /** A keyboard shortcut like `'mod+n'`, where `mod` is Command on Apple platforms and Control elsewhere. Its keys are displayed in the item, and it runs the item while the menu is closed, following its link. */
  shortcut?: string
  /**
   * Whether running the item closes the menu.
   * @defaultValue true
   */
  closeOnSelect?: boolean
  /** Shows the loading icon. An item is also loading while the Promise its `onSelect` or `@action` returned is pending. */
  loading?: boolean
  /**
   * Runs when the item is selected. `event.preventDefault()` keeps the menu open and skips `@action`. Return a Promise to keep the item pending until it settles.
   * `details.source` says how it was chosen, like `'mouse'`, `'keyboard'` or `'agent'`.
   */
  onSelect?: (event: Event, details: ActionDetails) => unknown
  /** Runs on a click of the row. A keyboard shortcut and an agent run an item without one, so prefer `onSelect`. */
  onClick?: (event: MouseEvent) => void
} & TMeta

export type MenuCheckboxItem<TMeta extends object = {}> = MenuRow & {
  type: 'checkbox'
  /** Identifies the item, in the menu's `@checked-change`. */
  value: string
  label: string
  /** Whether the item is checked. Pass it to control the item. */
  checked?: boolean
  /** Whether the item starts checked, when uncontrolled. */
  defaultChecked?: boolean
  disabled?: boolean
  /**
   * Whether toggling closes the menu.
   * @defaultValue false
   */
  closeOnSelect?: boolean
  /** Runs when the item wants to toggle. `details.cancel()` stops it. */
  onCheckedChange?: (checked: boolean, details: ChangeDetails<MenuCheckedChangeReason>) => void
} & TMeta

export type MenuRadioItem<TMeta extends object = {}> = MenuRow & {
  /** Selected in the group when the item is chosen. */
  value: string
  label: string
  disabled?: boolean
  /**
   * Whether choosing the item closes the menu.
   * @defaultValue false
   */
  closeOnSelect?: boolean
} & TMeta

export interface MenuRadioGroup<TMeta extends object = {}> {
  type: 'radio-group'
  /** Identifies the group in the menu's `@value-change`. */
  name: string
  /** The heading of the group, which names it. */
  label?: string
  /** The selected value. Pass it to control the group. `null` selects nothing. */
  value?: string | null
  /** The value selected at first, when uncontrolled. */
  defaultValue?: string | null
  items: LooseItem<MenuRadioItem<TMeta>>[]
  /** Runs when the selection wants to change. `details.cancel()` stops it. */
  onValueChange?: (value: string, details: ChangeDetails<MenuValueChangeReason>) => void
  class?: any
  ui?: Partial<Pick<Menu['slots'], 'radioGroup' | 'groupLabel'>>
}

export interface MenuGroup<TMeta extends object = {}> {
  type: 'group'
  /** The heading of the group, which names it. */
  label?: string
  items: MenuItem<TMeta>[]
  class?: any
  ui?: Partial<Pick<Menu['slots'], 'group' | 'groupLabel'>>
}

export interface MenuSeparator {
  type: 'separator'
  class?: any
}

export type MenuSubmenu<TMeta extends object = {}> = MenuRow & {
  type: 'submenu'
  label: string
  items: MenuItem<TMeta>[]
  /** Keeps the row focusable but stops it from opening its submenu. */
  disabled?: boolean
  /** Whether the submenu is open. Pass it to control the submenu. */
  open?: boolean
  /** Whether the submenu starts open, when uncontrolled. */
  defaultOpen?: boolean
  /** Milliseconds the pointer rests on the triggers of the next level before their submenu opens. */
  delay?: number
  /** Whether arrow keys wrap from the last item to the first. */
  loop?: boolean
  /** Opens, closes and inspects the submenu. */
  controller?: MenuController<any>
  /** Logs every state change of the submenu with its reason to the console, in development builds. */
  debug?: boolean
  /** The content of the submenu: its position against its row. */
  content?: MenuContentProps
  /** The classes of the row, and of the `content` of its submenu. */
  ui?: MenuRow['ui'] & Partial<Pick<Menu['slots'], 'content'>>
  onOpenChange?: (open: boolean, details: ChangeDetails<MenuOpenChangeReason>) => void
  onOpenChangeComplete?: (open: boolean) => void
} & TMeta

/**
 * UI SDK's `MenuData` entry: a string, an item, a checkbox item, a radio group, a group, a separator or a submenu.
 */
export type MenuItem<TMeta extends object = {}> = LooseItem<string | MenuActionItem<TMeta> | MenuCheckboxItem<TMeta> | MenuRadioGroup<TMeta> | MenuGroup<TMeta> | MenuSeparator | MenuSubmenu<TMeta>>

// The rows of the menu, at any depth: what the item slots receive. A string is an object there, `{ value, label }`.
type RowOf<I> = I extends string ? MenuActionItem
  : I extends { type: 'separator' } ? never
    : I extends { type: 'group', items: readonly (infer N)[] } ? RowOf<N>
      : I extends { type: 'radio-group', items: readonly (infer R)[] } ? R
        : I extends { items: readonly (infer N)[] } ? I | RowOf<N>
          : I

export interface MenuProps<T extends readonly MenuItem<any>[] = MenuItem<any>[], P = unknown> extends Omit<MenuOptions, 'items' | 'controller' | 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange' | 'onCheckedChange' | 'onValueChange' | 'onDismissAttempt'> {
  /** The menu as UI SDK's `MenuData`: strings, items, `{ type: 'checkbox' }`, `{ type: 'radio-group' }`, `{ type: 'group' }`, `{ type: 'separator' }` and `{ type: 'submenu' }`. */
  items?: T
  /** Opens, closes and inspects the menu from anywhere, and gives it a typed `payload`. Create one with `createMenuController()`. */
  controller?: MenuController<P, any>
  /** The trigger of the menu: a keyboard `shortcut` that opens it, the `payload` it opens the menu with, `disabled` and `focusableWhenDisabled`. */
  trigger?: Omit<MenuTriggerProps, 'controller' | 'id'>
  /** The right click area of the `context` slot: the `payload` it opens the menu with and `disabled`, which leaves the browser's own menu. */
  context?: Omit<MenuContextTriggerProps, 'controller' | 'id'>
  /**
   * The content of the menu: its position against the trigger, where focus goes when it closes and `keepMounted`. Without a trigger, or opened from the right click area, only `collisionPadding` is set.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: MenuContentProps
  /**
   * Display an arrow alongside the menu. The gap of `content.sideOffset` is then kept between the trigger and the tip of the arrow.
   * @defaultValue false
   */
  arrow?: boolean
  /** Stops the trigger and the right click area from opening the menu. */
  disabled?: boolean
  /**
   * @defaultValue 'md'
   */
  size?: Menu['variants']['size']
  /**
   * The icon displayed when a checkbox or radio item is checked.
   * @defaultValue appConfig.ui.icons.check
   * @IconifyIcon
   */
  checkedIcon?: IconProps['name']
  /**
   * The icon displayed when an item is loading.
   * @defaultValue appConfig.ui.icons.loading
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  /**
   * The icon displayed when the item is an external link.
   * Set to `false` to hide the external icon.
   * @defaultValue appConfig.ui.icons.external
   * @IconifyIcon
   */
  externalIcon?: boolean | IconProps['name']
  class?: any
  ui?: Menu['slots']
}

export interface MenuEmits<P = unknown> {
  'update:open': [open: boolean]
  /** Runs before `update:open`. `details.reason` says why, and `details.cancel()` stops it. */
  'openChange': [open: boolean, details: ChangeDetails<MenuOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: P, details: ChangeDetails<MenuPayloadChangeReason>]
  'checkedChange': [checked: boolean, details: MenuCheckedChangeDetails]
  'valueChange': [value: string, details: MenuValueChangeDetails]
  'dismissAttempt': [details: DismissAttemptDetails<MenuDismissReason>]
}

type ItemSlotProps<I> = {
  item: I
  index: number
  /** Whether the item is a link to the current route. */
  active: boolean
  /** Whether a checkbox or radio item is checked. `undefined` on the other rows. */
  checked: boolean | undefined
  /** Whether the Promise the item's `onSelect` or `@action` returned is running. */
  pending: boolean
  /** Why the last action of the item failed, until it runs again. */
  error: unknown
}

type ItemSlotPropsWithUi<I> = { [K in keyof (ItemSlotProps<I> & { ui: Menu['ui'] })]: (ItemSlotProps<I> & { ui: Menu['ui'] })[K] }

export type MenuSlots<T extends readonly MenuItem<any>[] = MenuItem<any>[], P = unknown, I extends object = Extract<RowOf<T[number]>, object>> = {
  'default'?(props: { open: boolean }): VNode[]
  'context'?(props: { open: boolean }): VNode[]
  'item'?(props: ItemSlotPropsWithUi<I>): VNode[]
  'item-leading'?(props: ItemSlotPropsWithUi<I>): VNode[]
  'item-label'?(props: ItemSlotProps<I>): VNode[]
  'item-description'?(props: ItemSlotProps<I>): VNode[]
  'item-trailing'?(props: ItemSlotPropsWithUi<I>): VNode[]
  'content-top'?(props: { sub: boolean, payload: P | undefined }): VNode[]
  'content-bottom'?(props: { sub: boolean, payload: P | undefined }): VNode[]
}
& DynamicSlots<MergeTypes<I>, 'label' | 'description', Omit<ItemSlotProps<I>, 'item'>>
& DynamicSlots<MergeTypes<I>, 'leading' | 'trailing', Omit<ItemSlotProps<I>, 'item'> & { ui: Menu['ui'] }>
</script>

<script setup lang="ts" generic="T extends readonly MenuItem<any>[], P = unknown">
import { computed, createVNode, getCurrentInstance, mergeProps, ref, render, toRef } from 'vue'
import { Menu as MenuRoot, MenuTrigger, MenuContextTrigger, MenuContent, MenuItem as MenuItemPart, MenuItemIcon, MenuCheckboxItem as MenuCheckboxItemPart, MenuRadioGroup as MenuRadioGroupPart, MenuRadioItem as MenuRadioItemPart, MenuItemIndicator, MenuShortcut, MenuGroup as MenuGroupPart, MenuGroupLabel, MenuSeparator as MenuSeparatorPart, MenuSub, MenuSubTrigger, MenuSubContent, MenuArrow } from '@ui-sdk/vue/menu'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { ButtonGroupReset } from '../composables/useButtonGroup'
import { useLocale } from '../composables/useLocale'
import { pick } from '../utils'
import { getActionAttrs, getItemAttrs } from '../utils/attributes'
import { getAvatarSize, getItemSize } from '../utils/size'
import { pickLinkProps } from '../utils/link'
import { Slot, hasElement } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useMenuParts } from '../parts/menu'
import ULinkBase from './LinkBase.vue'
import ULink from './Link.vue'
import UAvatar from './Avatar.vue'
import UIcon from './Icon.vue'
import UKbd from './Kbd.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<MenuProps<T, P>>(), {
  externalIcon: true
})
const emits = defineEmits<MenuEmits<P>>()
const slots = defineSlots<MenuSlots<T, P>>()

const props = useComponentProps<MenuProps<T, P>>('menu', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Menu['AppConfig']
const overrides = useComponentOverrides((ui: Menu['AppConfig']['ui']) => ui.menu)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'itemShortcuts', 'loop', 'delay', 'presentation', 'modal', 'controller', 'dismissible', 'debug', 'container'])
// Whether the right click area opened the menu, or took it over: a right click, the context menu key, or a long press
// outside the button
const fromContext = ref(false)

function isContextOpen(event?: Event) {
  const target = event?.target as Element | null | undefined
  return event?.type === 'contextmenu' || (!!target?.closest?.('[data-slot="menu-context-trigger"]') && !target.closest('[data-slot="menu-trigger"]'))
}

// The 8px gap is for a menu under its button. At the pointer of a right click it has UI SDK's own, 4px.
// The tip of the arrow sticks out of the content by half the diagonal of its square, 7px for the 10px one of the theme:
// the gap is then kept between the trigger and that tip.
const contentProps = toRef(() => {
  const content = defu(props.content, slots.default && !fromContext.value ? { side: 'bottom', sideOffset: 8, collisionPadding: 8 } : { collisionPadding: 8 }) as MenuContentProps
  return props.arrow ? { ...content, sideOffset: (content.sideOffset ?? 4) + 7 } : content
})

// The content typed by the controller's payload, which its state hands to the slots.
// It stays a direct child of the root: UI SDK renders the `items` itself unless it finds a content among its children.
const MenuContentOf = MenuContent<P>

const avatarSize = computed(() => getAvatarSize(props.size))
const itemSize = computed(() => getItemSize(props.size))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  arrow: props.arrow
}))

// The parts take the classes of their theme slot from here
useMenuParts(ui, () => props.ui, ['content', 'shortcut'])

// A string is its own value and label, and an action without a `value` reports its label:
// every row is an object from here on, in the template, in the slots and for UI SDK, which reads the shortcuts from it
function toEntries(entries: readonly MenuItem<any>[] | undefined): Record<string, any>[] {
  return (entries ?? []).map((entry) => {
    if (typeof entry === 'string') {
      return { value: entry, label: entry }
    }
    if (entry.type === 'group' || entry.type === 'submenu') {
      return { ...entry, items: toEntries(entry.items) }
    }
    return !entry.type || entry.type === 'item' ? { ...entry, value: entry.value ?? entry.label } : entry
  })
}

const entries = computed(() => toEntries(props.items))

function find(entries: Record<string, any>[], value: string): MenuActionItem | undefined {
  for (const entry of entries) {
    const found = entry.items && entry.type !== 'radio-group' ? find(entry.items, value) : !entry.type || entry.type === 'item' ? (entry.value === value && entry) : undefined
    if (found) {
      return found
    }
  }
}

// A pressed item runs its `onSelect`, then the menu's `@action`. A shortcut only runs `@action`:
// the item's `onSelect` runs from there, unless the item just ran it.
let selected = false

function onSelect(item: MenuActionItem, event: Event, details: ActionDetails) {
  selected = true
  queueMicrotask(() => selected = false)
  return item.onSelect?.(event, details)
}

function onAction(value: string, details: MenuActionDetails) {
  const item = selected ? undefined : find(entries.value, value)
  // Cancelable, so an `onSelect` that prevents the default skips `@action` and keeps a link item where it is, like a pressed item
  const event = details.event && !details.event.defaultPrevented ? details.event : new Event('select', { cancelable: true })
  const results = [item?.onSelect?.(event, { source: details.source })]
  if (!item || !event.defaultPrevented) {
    results.push(props.onAction?.(value, details))
    if (item?.to || item?.href) {
      followLink(item)
    }
  }
  const pending = results.filter(result => result instanceof Promise)
  return pending.length ? Promise.all(pending) : undefined
}

// A closed menu renders no item, so the shortcut of a link item clicks a link of its own, rendered for the moment:
// it goes through the router, opens its `target` and follows an external link like the item would
const appContext = getCurrentInstance()?.appContext ?? null

function followLink(item: Record<string, any>) {
  if (typeof document === 'undefined') {
    return
  }
  const container = document.createElement('div')
  container.hidden = true
  document.body.appendChild(container)
  const vnode = createVNode(ULink, pickLinkProps(item))
  vnode.appContext = appContext
  render(vnode, container)
  container.querySelector('a')?.click()
  render(null, container)
  container.remove()
}

function onOpenChange(open: boolean, details: ChangeDetails<MenuOpenChangeReason>) {
  emits('openChange', open, details)
  if (details.canceled) {
    return
  }
  if (open) {
    fromContext.value = isContextOpen(details.event)
  }
  emits('update:open', open)
}

// A right click in the area also moves a menu the button opened, with no `@open-change`
const contextListeners = { onContextmenu: () => fromContext.value = true }

// A part binds to the element its slot renders, a bare text gets the part's own element
// UI SDK's `mod+shift+n` as the keys `UKbd` draws, which takes the same names.
function kbds(shortcut: string) {
  return shortcut.split('+')
}

// A destructive item is an `error` one, unless it has a color of its own
function colorOf(item: Record<string, any>): Menu['variants']['color'] {
  return item.color ?? (item.destructive ? 'error' : undefined)
}

// The slot of a row, or of one of its parts: the `slot` of the item names it, `item` otherwise
function slotName(item: { slot?: string }): 'item'
function slotName(item: { slot?: string }, part: 'leading' | 'trailing'): 'item-leading'
function slotName(item: { slot?: string }, part: 'label' | 'description'): 'item-label'
function slotName(item: { slot?: string }, part?: string) {
  return [item.slot || 'item', part].filter(Boolean).join('-')
}

// UI SDK lines the first item of a submenu up with its row from the padding of the content. Ours is on the list.
const subContent = { alignOffset: -4, sideOffset: 3 }

const subProps = (item: Record<string, any>) => pick(item as MenuSubmenu, ['open', 'defaultOpen', 'delay', 'loop', 'controller', 'debug', 'onOpenChange', 'onOpenChangeComplete'])

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: any, index: number, active?: boolean, checked?: boolean, pending?: boolean, error?: unknown }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true },
    active: Boolean,
    // `undefined` for a row that isn't a checkbox or a radio item
    checked: { type: Boolean, default: undefined },
    pending: Boolean,
    error: null
  }
})
const [DefineEntriesTemplate, ReuseEntriesTemplate] = createReusableTemplate<{ items: Record<string, any>[] }>({
  props: {
    items: { type: Array as PropType<Record<string, any>[]>, required: true }
  }
})
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineItemTemplate v-slot="{ item, index, active = false, checked, pending = false, error }">
    <slot :name="slotName(item)" v-bind="{ item, index, active, checked, pending, error }" :ui="ui">
      <slot :name="slotName(item, 'leading')" v-bind="{ item, index, active, checked, pending, error }" :ui="ui">
        <MenuItemIcon v-if="pending || item.loading" :class="item.ui?.itemIcon" :color="colorOf(item)" :loading="true">
          <UIcon :name="props.loadingIcon || appConfig.ui.icons.loading" />
        </MenuItemIcon>
        <MenuItemIcon v-else-if="item.icon" :mirror="item.mirror" :class="item.ui?.itemIcon" :color="colorOf(item)" :active="active">
          <UIcon :name="item.icon" />
        </MenuItemIcon>
        <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="menu-item-leading-avatar" :class="ui.itemLeadingAvatar({ class: [props.ui?.itemLeadingAvatar, item.ui?.itemLeadingAvatar], active })" />
      </slot>

      <span v-if="item.label || item.description || !!slots[slotName(item, 'label')] || !!slots[slotName(item, 'description')]" data-slot="menu-item-wrapper" :class="ui.itemWrapper({ class: [props.ui?.itemWrapper, item.ui?.itemWrapper] })">
        <span data-slot="menu-item-label" :class="ui.itemLabel({ class: [props.ui?.itemLabel, item.ui?.itemLabel], active })">
          <slot :name="slotName(item, 'label')" v-bind="{ item, index, active, checked, pending, error }">
            {{ item.label }}
          </slot>

          <UIcon v-if="item.target === '_blank' && props.externalIcon !== false" :name="typeof props.externalIcon === 'string' ? props.externalIcon : appConfig.ui.icons.external" data-slot="menu-item-label-external-icon" :class="ui.itemLabelExternalIcon({ class: [props.ui?.itemLabelExternalIcon, item.ui?.itemLabelExternalIcon], color: colorOf(item), active })" />
        </span>

        <span v-if="item.description || !!slots[slotName(item, 'description')]" data-slot="menu-item-description" :class="ui.itemDescription({ class: [props.ui?.itemDescription, item.ui?.itemDescription] })">
          <slot :name="slotName(item, 'description')" v-bind="{ item, index, active, checked, pending, error }">
            {{ item.description }}
          </slot>
        </span>
      </span>

      <span v-if="item.type === 'submenu' || item.shortcut || checked !== undefined || !!slots[slotName(item, 'trailing')]" data-slot="menu-item-trailing" :class="ui.itemTrailing({ class: [props.ui?.itemTrailing, item.ui?.itemTrailing] })">
        <slot :name="slotName(item, 'trailing')" v-bind="{ item, index, active, checked, pending, error }" :ui="ui">
          <UIcon v-if="item.type === 'submenu'" :name="appConfig.ui.icons.chevronRight" data-slot="menu-item-trailing-icon" :class="ui.itemTrailingIcon({ class: [props.ui?.itemTrailingIcon, item.ui?.itemTrailingIcon], color: colorOf(item), active })" />
          <MenuShortcut v-else-if="item.shortcut" :class="ui.shortcut({ class: [props.ui?.shortcut, item.ui?.shortcut] })">
            <UKbd v-for="(key, keyIndex) in kbds(item.shortcut)" :key="keyIndex" :size="itemSize" :value="key" />
          </MenuShortcut>
        </slot>

        <MenuItemIndicator v-if="checked !== undefined" :class="item.ui?.itemIndicator" :color="colorOf(item)">
          <UIcon :name="props.checkedIcon || appConfig.ui.icons.check" />
        </MenuItemIndicator>
      </span>
    </slot>
  </DefineItemTemplate>

  <DefineEntriesTemplate v-slot="{ items: level }">
    <template v-for="(entry, index) in level" :key="index">
      <MenuSeparatorPart v-if="entry.type === 'separator'" :class="entry.class" />

      <MenuGroupPart v-else-if="entry.type === 'group'" :class="[entry.ui?.group, entry.class]">
        <MenuGroupLabel v-if="entry.label" :class="entry.ui?.groupLabel">
          {{ entry.label }}
        </MenuGroupLabel>

        <ReuseEntriesTemplate :items="entry.items" />
      </MenuGroupPart>

      <MenuRadioGroupPart
        v-else-if="entry.type === 'radio-group'"
        :name="entry.name"
        :value="entry.value"
        :default-value="entry.defaultValue"
        :class="[entry.ui?.radioGroup, entry.class]"
        @value-change="(value, details) => entry.onValueChange?.(value, details)"
      >
        <MenuGroupLabel v-if="entry.label" :class="entry.ui?.groupLabel">
          {{ entry.label }}
        </MenuGroupLabel>

        <MenuRadioItemPart
          v-for="(radio, radioIndex) in (entry.items as any[])"
          :key="radio.value"
          v-slot="{ state }"
          v-bind="getItemAttrs(radio)"
          :value="radio.value"
          :label="radio.label"
          :disabled="radio.disabled"
          :close-on-select="radio.closeOnSelect"
          :class="[radio.ui?.item, radio.class]"
          :color="colorOf(radio)"
          :active="false"
        >
          <ReuseItemTemplate :item="radio" :index="radioIndex" :checked="state.checked" />
        </MenuRadioItemPart>
      </MenuRadioGroupPart>

      <MenuCheckboxItemPart
        v-else-if="entry.type === 'checkbox'"
        v-slot="{ state }"
        v-bind="getItemAttrs(entry)"
        :value="entry.value"
        :label="entry.label"
        :disabled="entry.disabled"
        :checked="entry.checked"
        :default-checked="entry.defaultChecked"
        :close-on-select="entry.closeOnSelect"
        :class="[entry.ui?.item, entry.class]"
        :color="colorOf(entry)"
        :active="false"
        @checked-change="(checked, details) => entry.onCheckedChange?.(checked, details)"
      >
        <ReuseItemTemplate :item="entry" :index="index" :checked="state.checked" />
      </MenuCheckboxItemPart>

      <MenuSub v-else-if="entry.type === 'submenu'" v-bind="subProps(entry)">
        <MenuSubTrigger v-bind="getItemAttrs(entry)" :disabled="entry.disabled" unstyled :class="ui.item({ class: [props.ui?.item, entry.ui?.item, entry.class], color: colorOf(entry), active: false })">
          <ReuseItemTemplate :item="entry" :index="index" />
        </MenuSubTrigger>

        <MenuSubContent v-bind="{ ...subContent, ...entry.content }" :class="ui.content({ class: [props.ui?.content, entry.ui?.content], arrow: false })">
          <slot name="content-top" sub :payload="undefined" />

          <div role="presentation" data-slot="menu-list" :class="ui.list({ class: props.ui?.list })">
            <ReuseEntriesTemplate :items="entry.items" />
          </div>

          <slot name="content-bottom" sub :payload="undefined" />
        </MenuSubContent>
      </MenuSub>

      <ULink v-else-if="entry.to || entry.href" v-slot="{ active, ...linkProps }" v-bind="pickLinkProps(entry)" custom>
        <MenuItemPart
          unstyled
          :value="entry.value"
          :label="entry.label"
          :disabled="entry.disabled"
          :destructive="entry.destructive"
          :shortcut="entry.shortcut"
          :close-on-select="entry.closeOnSelect"
          :on-select="(event: Event, details: ActionDetails) => onSelect(entry, event, details)"
        >
          <template #render="{ props: itemProps, state }">
            <ULinkBase data-slot="menu-item" v-bind="mergeProps(linkProps, itemProps)" :class="ui.item({ class: [props.ui?.item, entry.ui?.item, entry.class], color: colorOf(entry), active })">
              <ReuseItemTemplate :item="entry" :index="index" :active="active" :pending="state.pending" :error="state.error" />
            </ULinkBase>
          </template>
        </MenuItemPart>
      </ULink>

      <MenuItemPart
        v-else
        v-slot="{ state }"
        v-bind="getActionAttrs(entry)"
        :value="entry.value"
        :label="entry.label"
        :disabled="entry.disabled"
        :destructive="entry.destructive"
        :shortcut="entry.shortcut"
        :close-on-select="entry.closeOnSelect"
        :on-select="(event: Event, details: ActionDetails) => onSelect(entry, event, details)"
        :class="[entry.ui?.item, entry.class]"
        :color="colorOf(entry)"
        :active="false"
      >
        <ReuseItemTemplate :item="entry" :index="index" :pending="state.pending" :error="state.error" />
      </MenuItemPart>
    </template>
  </DefineEntriesTemplate>

  <MenuRoot
    v-bind="rootProps"
    :items="(entries as MenuData)"
    :pending-announcement="props.pendingAnnouncement ?? t('menu.pending')"
    :on-action="onAction"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
    @payload-change="(payload, details) => emits('payloadChange', payload as P, details)"
    @checked-change="(checked, details) => emits('checkedChange', checked, details)"
    @value-change="(value, details) => emits('valueChange', value, details)"
    @dismiss-attempt="emits('dismissAttempt', $event)"
  >
    <MenuTrigger v-if="!!slots.default" v-bind="props.trigger" :disabled="props.trigger?.disabled ?? props.disabled">
      <template #render="{ props: triggerProps, state }">
        <Slot v-if="hasElement(slots.default({ open: state.open }))" v-bind="mergeProps($attrs, triggerProps)" :class="props.class">
          <slot :open="state.open" />
        </Slot>
        <button v-else v-bind="mergeProps($attrs, triggerProps)" :class="props.class">
          <slot :open="state.open" />
        </button>
      </template>
    </MenuTrigger>

    <MenuContextTrigger v-if="!!slots.context" v-bind="props.context" :disabled="props.context?.disabled ?? props.disabled">
      <template #render="{ props: contextProps, state }">
        <Slot v-if="hasElement(slots.context({ open: state.open }))" v-bind="slots.default ? mergeProps(contextListeners, contextProps) : mergeProps($attrs, contextProps)" :class="!slots.default && props.class">
          <slot name="context" :open="state.open" />
        </Slot>
        <div v-else v-bind="slots.default ? mergeProps(contextListeners, contextProps) : mergeProps($attrs, contextProps)" :class="!slots.default && props.class">
          <slot name="context" :open="state.open" />
        </div>
      </template>
    </MenuContextTrigger>

    <MenuContentOf v-slot="{ state }" data-slot="menu-content" v-bind="!slots.default && !slots.context ? mergeProps($attrs, contentProps) : contentProps" :class="ui.content({ class: [!slots.default && !slots.context && props.class, props.ui?.content] })">
      <ButtonGroupReset>
        <MenuArrow v-if="!!props.arrow" />

        <slot name="content-top" :sub="false" :payload="state.payload" />

        <div role="presentation" data-slot="menu-list" :class="ui.list({ class: props.ui?.list })">
          <ReuseEntriesTemplate :items="entries" />
        </div>

        <slot name="content-bottom" :sub="false" :payload="state.payload" />
      </ButtonGroupReset>
    </MenuContentOf>
  </MenuRoot>
</template>
