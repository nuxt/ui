<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode, FunctionalComponent } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { NavigationMenuOptions, NavigationMenuContentProps, NavigationMenuViewportProps, NavigationMenuValueChangeReason } from '@ui-sdk/vue/navigation-menu'
import theme from '../theme/navigation-menu'
import type { AvatarProps } from './Avatar.vue'
import type { BadgeProps } from './Badge.vue'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { LinkProps } from './Link.vue'
import type { TooltipProps } from './Tooltip.vue'
import type { DynamicSlots, MergeTypes, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type NavigationMenu = ComponentConfig<typeof theme, AppConfig, 'navigationMenu'>

export type { NavigationMenuValueChangeReason, NavigationMenuChangeOptions, NavigationMenuMotion, NavigationMenuState, NavigationMenuContentState, NavigationMenuIndicatorState, NavigationMenuItemState, NavigationMenuLinkIconState, NavigationMenuLinkState, NavigationMenuListState, NavigationMenuTriggerState, NavigationMenuViewportState, NavigationMenuContentProps, NavigationMenuViewportProps } from '@ui-sdk/vue/navigation-menu'

/**
 * A link or a trigger: with `children` or a `#<slot>-content` slot it opens a panel, with `to` or `href` it is a link, with both it is a link and a trigger beside it.
 * `TMeta` adds custom fields, like `NavigationMenuLinkItem<{ id: number }>`. They reach the slots typed.
 */
export type NavigationMenuLinkItem<TMeta extends object = {}> = Omit<LinkProps, 'type' | 'raw' | 'custom' | 'ui'> & AriaDataAttributes & {
  type?: 'link'
  /**
   * Identifies the item, for `v-model`. Defaults to its position, as a string.
   */
  value?: string
  label?: string
  /** Shown under the label of a link in a panel. */
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** Flips the icon in right-to-left text, for icons that point a way, like arrows. */
  mirror?: boolean
  avatar?: AvatarProps
  /**
   * Display a badge on the item.
   * `{ size: 'sm', color: 'neutral', variant: 'outline' }`{lang="ts-type"}
   */
  badge?: string | number | BadgeProps
  /**
   * Display a chip around the icon of the item.
   * `{ inset: true }`{lang="ts-type"}
   */
  chip?: boolean | ChipProps
  /**
   * Display a tooltip on the item with its label.
   */
  tooltip?: boolean | TooltipProps
  /**
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /** Whether pressing the link closes the menu. Overrides the menu's `closeOnSelect`. */
  closeOnSelect?: boolean
  /** The name of a slot to render this item with, and `<slot>-leading`, `<slot>-label`, `<slot>-trailing`, `<slot>-content`. */
  slot?: string
  children?: LooseItem<NavigationMenuLinkItem<TMeta>>[]
  onSelect?: (event: Event) => void
  onClick?: (event: MouseEvent) => void
  class?: any
  ui?: Partial<Pick<NavigationMenu['slots'], 'item' | 'link' | 'trigger' | 'linkIcon' | 'linkLeadingAvatar' | 'linkLeadingChip' | 'linkLabel' | 'linkLabelExternalIcon' | 'linkTrailing' | 'linkTrailingBadge' | 'linkTrailingIcon' | 'content' | 'childList' | 'childLabel' | 'childItem' | 'childLink' | 'childLinkIcon' | 'childLinkWrapper' | 'childLinkLabel' | 'childLinkLabelExternalIcon' | 'childLinkDescription' | 'childContent' | 'childTrailingIcon'>>
} & TMeta

export interface NavigationMenuGroup<TMeta extends object = {}> {
  type: 'group'
  /** Shown above the items in a vertical menu, and read by screen readers in both orientations. */
  label?: string
  items: LooseItem<NavigationMenuLinkItem<TMeta>>[]
  class?: any
}

export interface NavigationMenuSeparator {
  type: 'separator'
  class?: any
}

/**
 * An entry of the menu: an item, a group of items or a separator.
 */
export type NavigationMenuItem<TMeta extends object = {}> = LooseItem<NavigationMenuLinkItem<TMeta> | NavigationMenuGroup<TMeta> | NavigationMenuSeparator>

type ItemOf<T> = T extends { type: 'group', items: readonly (infer G)[] } ? G : T extends { type: 'separator' } ? never : T

export interface NavigationMenuProps<T extends NavigationMenuItem = NavigationMenuItem> extends Omit<NavigationMenuOptions, 'onValueChange' | 'onOpenChangeComplete'> {
  items?: T[]
  /** The open item's value, `null` while every panel is closed. Can be bound with `v-model`, as `value` is with `v-model:value`. */
  modelValue?: string | null
  /**
   * The icon displayed on the items that open a panel.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /**
   * The icon displayed when the item is an external link.
   * Set to `false` to hide the external icon.
   * @defaultValue appConfig.ui.icons.external
   * @IconifyIcon
   */
  externalIcon?: boolean | IconProps['name']
  /**
   * @defaultValue 'primary'
   */
  color?: NavigationMenu['variants']['color']
  /**
   * @defaultValue 'pill'
   */
  variant?: NavigationMenu['variants']['variant']
  /**
   * Show the icons only, the labels stay for screen readers and the tooltips.
   * Only works when `orientation` is `vertical`.
   * @defaultValue false
   */
  collapsed?: boolean
  /**
   * Display a tooltip with its label on every item while the menu is `collapsed`.
   * `{ delay: 0, content: { side: 'inline-end' } }`{lang="ts-type"}
   * @defaultValue false
   */
  tooltip?: boolean | TooltipProps
  /** Display a line next to the current page's item. */
  highlight?: boolean
  /**
   * @defaultValue 'primary'
   */
  highlightColor?: NavigationMenu['variants']['highlightColor']
  /** Render the links with equal padding on all sides. */
  square?: boolean
  /** The props of every panel: `keepMounted`, `hiddenUntilFound`, and its placement when it opens in a nested menu. */
  content?: NavigationMenuContentProps
  /**
   * The layout of the panels. `horizontal` spans the whole menu, `vertical` follows the open item.
   * Only works when `orientation` is `horizontal`.
   * @defaultValue 'horizontal'
   */
  contentOrientation?: NavigationMenu['variants']['contentOrientation']
  /**
   * The popup that holds the open panel: `side`, `align`, `sideOffset`, `alignOffset`, `collisionPadding` and `anchor`.
   * Set to `false` to make each panel its own popup, placed by `content`.
   * @defaultValue true
   */
  viewport?: boolean | NavigationMenuViewportProps
  /**
   * Display an arrow under the open item, pointing at its panel.
   * Only works when `orientation` is `horizontal`.
   * @defaultValue false
   */
  arrow?: boolean
  class?: any
  ui?: NavigationMenu['slots']
}

export interface NavigationMenuEmits {
  'update:modelValue': [value: string | null]
  'update:value': [value: string | null]
  /** Runs when an item wants to open or the open one to close. `details.reason` says why, and `details.cancel()` stops it. */
  'valueChange': [value: string | null, details: ChangeDetails<NavigationMenuValueChangeReason>]
  /** Runs once the menu has finished opening or closing, after any animation. Switching items doesn't count. */
  'openChangeComplete': [open: boolean]
}

type SlotProps<T> = (props: { item: T, index: number, active: boolean, ui: NavigationMenu['ui'] }) => VNode[]

export type NavigationMenuSlots<
  A extends NavigationMenuItem = NavigationMenuItem,
  T extends ItemOf<A> = ItemOf<A>
> = {
  'item'?: SlotProps<T>
  'item-leading'?: SlotProps<T>
  'item-label'?: (props: { item: T, index: number, active: boolean }) => VNode[]
  'item-trailing'?: SlotProps<T>
  'item-content'?: (props: { item: T, index: number, active: boolean, ui: NavigationMenu['ui'], close: () => void }) => VNode[]
  'list-leading'?: (props?: {}) => VNode[]
  'list-trailing'?: (props?: {}) => VNode[]
}
& DynamicSlots<MergeTypes<T>, 'label', { index: number, active: boolean }>
& DynamicSlots<MergeTypes<T>, 'leading' | 'trailing', { index: number, active: boolean, ui: NavigationMenu['ui'] }>
& DynamicSlots<MergeTypes<T>, 'content', { index: number, active: boolean, ui: NavigationMenu['ui'], close: () => void }>

</script>

<script setup lang="ts" generic="T extends NavigationMenuItem">
import { computed, h, mergeProps, useTemplateRef } from 'vue'
import { NavigationMenu as Root, NavigationMenuList as List, NavigationMenuItem as Item, NavigationMenuTrigger as Trigger, NavigationMenuContent as Content, NavigationMenuLink as Link, NavigationMenuLinkIcon as LinkIcon, NavigationMenuIndicator as Indicator, NavigationMenuViewport as Viewport, createNavigationMenuController } from '@ui-sdk/vue/navigation-menu'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { useSidebar } from '../composables/useSidebar'
import { pickLinkProps } from '../utils/link'
import { getActionAttrs } from '../utils/attributes'
import { tv } from '../utils/tv'
import ULinkBase from './LinkBase.vue'
import ULink from './Link.vue'
import UAvatar from './Avatar.vue'
import UIcon from './Icon.vue'
import UBadge from './Badge.vue'
import UChip from './Chip.vue'
import UTooltip from './Tooltip.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<NavigationMenuProps<T>>(), {
  orientation: 'horizontal',
  contentOrientation: 'horizontal',
  viewport: true,
  externalIcon: true
})
const emits = defineEmits<NavigationMenuEmits>()
const slots = defineSlots<NavigationMenuSlots<T>>()

const props = useComponentProps<NavigationMenuProps<T>>('navigationMenu', _props, theme)

const { t } = useLocale()
const prefix = usePrefix()
const appConfig = useThemeConfig() as NavigationMenu['AppConfig']
const overrides = useComponentOverrides((ui: NavigationMenu['AppConfig']['ui']) => ui.navigationMenu)

const rootProps = useForwardProps(props, ['modelValue', 'value', 'defaultValue', 'delay', 'closeDelay', 'openOnHover', 'closeOnSelect', 'orientation', 'container', 'debug'])

// The caller's controller or our own, so the panels' slots and a template ref can close the menu
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createNavigationMenuController()
const controller = computed(() => props.controller ?? ownController)

const root = useTemplateRef<{ $el: Element }>('root')

const vertical = computed(() => props.orientation === 'vertical')
const isCollapsed = computed(() => vertical.value && !!props.collapsed)
// In a sidebar collapsed to its icons, the theme hides the labels from the sidebar's `data-collapsible`.
// Its state only gives each item a tooltip
const sidebar = useSidebar()
const iconOnly = computed(() => vertical.value && !!sidebar?.iconOnly.value)
// Panels follow their item in a vertical menu
const panelOrientation = computed(() => vertical.value ? 'vertical' : props.contentOrientation)

const hasViewport = computed(() => props.viewport !== false)

// A horizontal panel spans the whole menu: the viewport is anchored to the root, not to the open trigger
const placement = computed<NavigationMenuViewportProps>(() => panelOrientation.value === 'horizontal' ? { anchor: root.value?.$el ?? null, align: 'start', sideOffset: 0 } : { sideOffset: vertical.value ? 4 : 0 })
const viewportProps = computed<NavigationMenuViewportProps>(() => ({ ...placement.value, ...(typeof props.viewport === 'object' ? props.viewport : {}) }))
// Without a viewport, each top-level panel is its own popup, placed as the viewport would be
const contentProps = computed<NavigationMenuContentProps>(() => hasViewport.value ? { ...props.content } : { ...placement.value, ...props.content })

const tooltipProps = computed(() => defu(typeof props.tooltip === 'object' ? props.tooltip : {}, { delay: 0, content: { side: 'inline-end' as const } }) as TooltipProps)

const [DefineLabelTemplate, ReuseLabelTemplate] = createReusableTemplate<{ item: NavigationMenuLinkItem, index: number, active: boolean, inLink?: boolean, chevron?: boolean }>({
  props: { item: Object, index: Number, active: Boolean, inLink: Boolean, chevron: Boolean }
})
const [DefineEntryTemplate, ReuseEntryTemplate] = createReusableTemplate<{ item: NavigationMenuLinkItem, index: number, value: string }>({
  props: { item: Object, index: Number, value: String }
})
const [DefinePanelTemplate, ReusePanelTemplate] = createReusableTemplate<{ item: NavigationMenuLinkItem, index: number, active: boolean }>({
  props: { item: Object, index: Number, active: Boolean }
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  contentOrientation: panelOrientation.value,
  collapsed: isCollapsed.value,
  color: props.color,
  variant: props.variant,
  highlight: props.highlight,
  highlightColor: props.highlightColor || props.color,
  square: props.square,
  viewport: hasViewport.value
}))

// The slot names an item renders with. Functions, not computed: slots aren't reactive in production
function slotName(item: NavigationMenuLinkItem, suffix?: string) {
  return (item.slot ? (suffix ? `${item.slot}-${suffix}` : item.slot) : (suffix ? `item-${suffix}` : 'item')) as keyof NavigationMenuSlots<T>
}

function hasPanel(item: NavigationMenuLinkItem) {
  return !!(item.children?.length || slots[slotName(item, 'content')])
}

function isLink(item: NavigationMenuLinkItem) {
  return !!(item.to || item.href)
}

function tooltipOf(item: NavigationMenuLinkItem): TooltipProps | undefined {
  // A disabled button can't be focused, so keyboard users would never reach its tooltip
  if (item.disabled) {
    return
  }
  if (item.tooltip) {
    return { ...(isCollapsed.value || iconOnly.value ? tooltipProps.value : {}), text: item.label, ...(typeof item.tooltip === 'object' ? item.tooltip : {}) }
  }
  if ((isCollapsed.value && props.tooltip) || iconOnly.value) {
    return { ...tooltipProps.value, text: item.label }
  }
}

// Wraps an item in a `UTooltip` when it has one
const MaybeTooltip: FunctionalComponent<{ tooltip?: TooltipProps }> = (p, { slots: s }) => p.tooltip ? h(UTooltip, p.tooltip as Record<string, any>, s) : s.default?.()

function itemClass(item: NavigationMenuLinkItem, active: boolean, extra: Record<string, unknown> = {}) {
  return { active, disabled: !!item.disabled, ...extra }
}

function onLinkClick(item: NavigationMenuLinkItem, event: Event) {
  item.onSelect?.(event)
}

function close() {
  controller.value.close()
}

defineExpose({
  /** The controller of the menu: `setValue(value)`, `getValue()`, `isOpen()`, `close()` and `focus()`. */
  controller
})
</script>

<template>
  <!-- What a link or a trigger shows: leading, label, trailing -->
  <DefineLabelTemplate v-slot="{ item, index, active, inLink, chevron }">
    <slot :name="slotName(item)" :item="(item as any)" :index="index" :active="active" :ui="ui">
      <slot :name="slotName(item, 'leading')" :item="(item as any)" :index="index" :active="active" :ui="ui">
        <UAvatar v-if="item.avatar" size="3xs" v-bind="item.avatar" data-slot="navigation-menu-link-leading-avatar" :class="ui.linkLeadingAvatar({ class: [props.ui?.linkLeadingAvatar, item.ui?.linkLeadingAvatar], active, disabled: !!item.disabled })" />
        <UChip
          v-else-if="item.icon && item.chip"
          size="sm"
          inset
          v-bind="typeof item.chip === 'object' ? item.chip : {}"
          data-slot="navigation-menu-link-leading-chip"
          :class="ui.linkLeadingChip({ class: [props.ui?.linkLeadingChip, item.ui?.linkLeadingChip] })"
        >
          <UIcon :name="item.icon" data-slot="navigation-menu-link-icon" :class="ui.linkIcon({ class: [props.ui?.linkIcon, item.ui?.linkIcon], active, disabled: !!item.disabled })" />
        </UChip>
        <LinkIcon v-else-if="item.icon && inLink" :mirror="item.mirror" :class="ui.linkIcon({ class: [props.ui?.linkIcon, item.ui?.linkIcon], active, disabled: !!item.disabled })">
          <template #render="{ props: partProps }">
            <UIcon :name="item.icon" v-bind="partProps" />
          </template>
        </LinkIcon>
        <UIcon v-else-if="item.icon" :name="item.icon" data-slot="navigation-menu-link-icon" :class="ui.linkIcon({ class: [props.ui?.linkIcon, item.ui?.linkIcon], active, disabled: !!item.disabled })" />
      </slot>

      <span v-if="item.label || !!slots[slotName(item, 'label')]" data-slot="navigation-menu-link-label" :class="ui.linkLabel({ class: [props.ui?.linkLabel, item.ui?.linkLabel] })">
        <slot :name="slotName(item, 'label')" :item="(item as any)" :index="index" :active="active">
          {{ item.label }}
        </slot>

        <UIcon v-if="item.target === '_blank' && props.externalIcon !== false" :name="typeof props.externalIcon === 'string' ? props.externalIcon : appConfig.ui.icons.external" data-slot="navigation-menu-link-label-external-icon" :class="ui.linkLabelExternalIcon({ class: [props.ui?.linkLabelExternalIcon, item.ui?.linkLabelExternalIcon] })" />
      </span>

      <span v-if="(item.badge || item.badge === 0) || chevron || item.trailingIcon || !!slots[slotName(item, 'trailing')]" data-slot="navigation-menu-link-trailing" :class="ui.linkTrailing({ class: [props.ui?.linkTrailing, item.ui?.linkTrailing] })">
        <slot :name="slotName(item, 'trailing')" :item="(item as any)" :index="index" :active="active" :ui="ui">
          <UBadge
            v-if="item.badge || item.badge === 0"
            color="neutral"
            variant="outline"
            size="sm"
            v-bind="(typeof item.badge === 'string' || typeof item.badge === 'number') ? { label: item.badge } : item.badge"
            data-slot="navigation-menu-link-trailing-badge"
            :class="ui.linkTrailingBadge({ class: [props.ui?.linkTrailingBadge, item.ui?.linkTrailingBadge] })"
          />

          <UIcon v-if="chevron || item.trailingIcon" :name="item.trailingIcon || (chevron ? props.trailingIcon || appConfig.ui.icons.chevronDown : '')" data-slot="navigation-menu-link-trailing-icon" :class="ui.linkTrailingIcon({ class: [props.ui?.linkTrailingIcon, item.ui?.linkTrailingIcon] })" />
        </slot>
      </span>
    </slot>
  </DefineLabelTemplate>

  <!-- A panel: the item's `content` slot, or its children as links, in a nested menu when one of them has children -->
  <DefinePanelTemplate v-slot="{ item, index, active }">
    <slot
      :name="slotName(item, 'content')"
      :item="(item as any)"
      :index="index"
      :active="active"
      :ui="ui"
      :close="close"
    >
      <component
        :is="item.children?.some(child => child.children?.length) ? Root : 'div'"
        :orientation="item.children?.some(child => child.children?.length) ? 'vertical' : undefined"
        :class="prefix('contents')"
      >
        <component
          :is="item.children?.some(child => child.children?.length) ? List : 'ul'"
          data-slot="navigation-menu-child-list"
          :class="ui.childList({ class: [props.ui?.childList, item.ui?.childList] })"
        >
          <li v-if="vertical && item.label" data-slot="navigation-menu-child-label" :class="ui.childLabel({ class: [props.ui?.childLabel, item.ui?.childLabel] })">
            {{ item.label }}
          </li>

          <component
            :is="item.children?.some(child => child.children?.length) ? Item : 'li'"
            v-for="(child, childIndex) in item.children"
            :key="child.value ?? childIndex"
            :value="item.children?.some(c => c.children?.length) ? (child.value ?? String(childIndex)) : undefined"
            data-slot="navigation-menu-child-item"
            :class="ui.childItem({ class: [props.ui?.childItem, item.ui?.childItem, child.ui?.childItem] })"
          >
            <template v-if="child.children?.length">
              <Trigger v-bind="getActionAttrs(child)" :disabled="child.disabled" :class="ui.childLink({ class: [props.ui?.childLink, item.ui?.childLink, child.ui?.childLink, child.class], active: false })">
                <UIcon v-if="child.icon" :name="child.icon" data-slot="navigation-menu-child-link-icon" :class="ui.childLinkIcon({ class: [props.ui?.childLinkIcon, item.ui?.childLinkIcon], active: false })" />
                <span data-slot="navigation-menu-child-link-label" :class="ui.childLinkLabel({ class: [props.ui?.childLinkLabel, item.ui?.childLinkLabel], active: false })">{{ child.label }}</span>
                <UIcon :name="appConfig.ui.icons.chevronRight" data-slot="navigation-menu-child-trailing-icon" :class="ui.childTrailingIcon({ class: [props.ui?.childTrailingIcon, item.ui?.childTrailingIcon] })" />
              </Trigger>

              <Content v-bind="props.content" :class="ui.childContent({ class: [props.ui?.childContent, item.ui?.childContent] })">
                <ReusePanelTemplate :item="child" :index="childIndex" :active="false" />
              </Content>
            </template>

            <ULink v-else v-slot="{ active: childActive, ...linkProps }" v-bind="pickLinkProps(child as Omit<NavigationMenuLinkItem, 'type'>)" custom>
              <Link :current="childActive || child.active" :close-on-select="child.closeOnSelect">
                <template #render="{ props: partProps }">
                  <ULinkBase v-bind="mergeProps(linkProps, partProps, { onClick: (event: Event) => onLinkClick(child, event) })" :class="ui.childLink({ class: [props.ui?.childLink, item.ui?.childLink, child.ui?.childLink, child.class], active: childActive || child.active })">
                    <LinkIcon v-if="child.icon" :mirror="child.mirror" :class="ui.childLinkIcon({ class: [props.ui?.childLinkIcon, item.ui?.childLinkIcon, child.ui?.childLinkIcon], active: childActive || child.active })">
                      <template #render="{ props: iconProps }">
                        <UIcon :name="child.icon" v-bind="iconProps" />
                      </template>
                    </LinkIcon>

                    <div data-slot="navigation-menu-child-link-wrapper" :class="ui.childLinkWrapper({ class: [props.ui?.childLinkWrapper, item.ui?.childLinkWrapper] })">
                      <p data-slot="navigation-menu-child-link-label" :class="ui.childLinkLabel({ class: [props.ui?.childLinkLabel, item.ui?.childLinkLabel], active: childActive || child.active })">
                        {{ child.label }}

                        <UIcon v-if="child.target === '_blank' && props.externalIcon !== false" :name="typeof props.externalIcon === 'string' ? props.externalIcon : appConfig.ui.icons.external" data-slot="navigation-menu-child-link-label-external-icon" :class="ui.childLinkLabelExternalIcon({ class: [props.ui?.childLinkLabelExternalIcon, item.ui?.childLinkLabelExternalIcon] })" />
                      </p>
                      <p v-if="child.description && !vertical" data-slot="navigation-menu-child-link-description" :class="ui.childLinkDescription({ class: [props.ui?.childLinkDescription, item.ui?.childLinkDescription], active: childActive || child.active })">
                        {{ child.description }}
                      </p>
                    </div>
                  </ULinkBase>
                </template>
              </Link>
            </ULink>
          </component>
        </component>
      </component>
    </slot>
  </DefinePanelTemplate>

  <!-- A top-level item: a link, a trigger with its panel, or both -->
  <DefineEntryTemplate v-slot="{ item, index, value }">
    <ULink v-slot="{ active: linkActive, ...linkProps }" v-bind="isLink(item) ? pickLinkProps(item as Omit<NavigationMenuLinkItem, 'type'>) : {}" custom>
      <Item :value="value" data-slot="navigation-menu-item" :class="ui.item({ class: [props.ui?.item, item.ui?.item] })">
        <!-- A link, beside its trigger when it opens a panel too -->
        <MaybeTooltip v-if="isLink(item) && !(hasPanel(item) && isCollapsed)" :tooltip="tooltipOf(item)">
          <Link :current="linkActive || item.active" :close-on-select="item.closeOnSelect">
            <template #render="{ props: partProps }">
              <ULinkBase data-slot="navigation-menu-link" v-bind="mergeProps(linkProps, partProps, { onClick: (event: Event) => onLinkClick(item, event) })" :class="ui.link({ class: [props.ui?.link, item.ui?.link, item.class], ...itemClass(item, linkActive || !!item.active) })">
                <ReuseLabelTemplate :item="item" :index="index" :active="linkActive || !!item.active" :in-link="true" />
              </ULinkBase>
            </template>
          </Link>
        </MaybeTooltip>

        <template v-if="hasPanel(item)">
          <Trigger
            v-if="isLink(item) && !isCollapsed"
            :disabled="item.disabled"
            :aria-label="t('navigationMenu.more', { label: item.label ?? '' })"
            :class="ui.trigger({ class: [props.ui?.trigger, item.ui?.trigger], ...itemClass(item, false, { split: true }) })"
          >
            <UIcon :name="props.trailingIcon || appConfig.ui.icons.chevronDown" data-slot="navigation-menu-link-trailing-icon" :class="ui.linkTrailingIcon({ class: [props.ui?.linkTrailingIcon, item.ui?.linkTrailingIcon] })" />
          </Trigger>

          <MaybeTooltip v-else :tooltip="tooltipOf(item)">
            <Trigger v-bind="getActionAttrs(item)" :disabled="item.disabled" :class="ui.trigger({ class: [props.ui?.trigger, item.ui?.trigger, item.class], ...itemClass(item, linkActive || !!item.active) })">
              <ReuseLabelTemplate :item="item" :index="index" :active="linkActive || !!item.active" :chevron="true" />
            </Trigger>
          </MaybeTooltip>

          <Content v-bind="contentProps" :class="ui.content({ class: [props.ui?.content, item.ui?.content] })">
            <ReusePanelTemplate :item="item" :index="index" :active="linkActive || !!item.active" />
          </Content>
        </template>

        <MaybeTooltip v-else-if="!isLink(item)" :tooltip="tooltipOf(item)">
          <Link :current="!!item.active" :close-on-select="item.closeOnSelect">
            <template #render="{ props: partProps }">
              <ULinkBase data-slot="navigation-menu-link" v-bind="mergeProps(getActionAttrs(item), partProps, { as: item.as, disabled: item.disabled, onClick: (event: Event) => onLinkClick(item, event) })" :class="ui.link({ class: [props.ui?.link, item.ui?.link, item.class], ...itemClass(item, !!item.active) })">
                <ReuseLabelTemplate :item="item" :index="index" :active="!!item.active" :in-link="true" />
              </ULinkBase>
            </template>
          </Link>
        </MaybeTooltip>
      </Item>
    </ULink>
  </DefineEntryTemplate>

  <Root
    ref="root"
    v-bind="{ ...$attrs, ...rootProps }"
    :controller="controller"
    data-slot="navigation-menu"
    :data-collapsed="isCollapsed || undefined"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @update:model-value="emits('update:modelValue', $event)"
    @update:value="emits('update:value', $event)"
    @value-change="(value: string | null, details: ChangeDetails<NavigationMenuValueChangeReason>) => emits('valueChange', value, details)"
    @open-change-complete="emits('openChangeComplete', $event)"
  >
    <slot name="list-leading" />

    <List data-slot="navigation-menu-list" :class="ui.list({ class: props.ui?.list })">
      <template v-for="(entry, index) in props.items" :key="(entry as NavigationMenuLinkItem).value ?? index">
        <li v-if="entry.type === 'separator'" aria-hidden="true" data-slot="navigation-menu-separator" :class="ui.separator({ class: [props.ui?.separator, entry.class] })" />

        <li v-else-if="entry.type === 'group'" data-slot="navigation-menu-group" :class="ui.group({ class: [props.ui?.group, entry.class] })">
          <span v-if="entry.label" data-slot="navigation-menu-group-label" :class="ui.groupLabel({ class: props.ui?.groupLabel })">{{ entry.label }}</span>

          <ul :aria-label="entry.label" data-slot="navigation-menu-group-list" :class="ui.groupList({ class: props.ui?.groupList })">
            <ReuseEntryTemplate
              v-for="(item, itemIndex) in entry.items"
              :key="item.value ?? itemIndex"
              :item="item"
              :index="itemIndex"
              :value="item.value ?? `${index}-${itemIndex}`"
            />
          </ul>
        </li>

        <ReuseEntryTemplate v-else :item="(entry as NavigationMenuLinkItem)" :index="index" :value="(entry as NavigationMenuLinkItem).value ?? String(index)" />
      </template>
    </List>

    <slot name="list-trailing" />

    <Indicator v-if="props.arrow && !vertical" :class="ui.indicator({ class: props.ui?.indicator })">
      <div data-slot="navigation-menu-arrow" :class="ui.arrow({ class: props.ui?.arrow })" />
    </Indicator>

    <Viewport v-if="hasViewport" v-bind="viewportProps" :class="ui.viewport({ class: props.ui?.viewport })" />
  </Root>
</template>
