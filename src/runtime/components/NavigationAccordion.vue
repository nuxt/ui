<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode, FunctionalComponent } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { AccordionOptions, AccordionValueChangeReason } from '@ui-sdk/vue/accordion'
import theme from '../theme/navigation-accordion'
import type { NavigationMenuLinkItem, NavigationMenuGroup, NavigationMenuSeparator } from './NavigationMenu.vue'
import type { TooltipProps } from './Tooltip.vue'
import type { IconProps } from './Icon.vue'
import type { DynamicSlots, MergeTypes } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type NavigationAccordion = ComponentConfig<typeof theme, AppConfig, 'navigationAccordion'>

/**
 * A page in a navigation tree, such as the one `queryCollectionNavigation` returns in `@nuxt/content`.
 */
export interface ContentNavigationItem {
  title: string
  path: string
  stem?: string
  children?: ContentNavigationItem[]
  /**
   * `false` on a directory without a page of its own.
   */
  page?: false
  [key: string]: unknown
}

/**
 * A link, or a section that opens its `children` below it. With `to` and `children`, it is a link and a trigger beside it.
 * The fields of `NavigationMenu`'s item, so one list of items fits both, with a `ui` of this component's slots.
 */
export type NavigationAccordionLinkItem<TMeta extends object = {}> = Omit<NavigationMenuLinkItem, 'children' | 'ui'> & {
  children?: NavigationAccordionLinkItem<TMeta>[]
  ui?: Partial<Pick<NavigationAccordion['slots'], 'item' | 'header' | 'link' | 'trigger' | 'linkIcon' | 'linkLeadingAvatar' | 'linkLeadingChip' | 'linkLabel' | 'linkLabelExternalIcon' | 'linkTrailing' | 'linkTrailingBadge' | 'linkTrailingIcon' | 'panel' | 'childItem'>>
} & TMeta

/**
 * An entry of the accordion: an item, a group of items or a separator.
 */
export type NavigationAccordionItem<TMeta extends object = {}> = NavigationAccordionLinkItem<TMeta> | (Omit<NavigationMenuGroup, 'items'> & { items: NavigationAccordionLinkItem<TMeta>[] }) | NavigationMenuSeparator

type ItemOf<T> = T extends { type: 'group', items: readonly (infer G)[] } ? G : T extends { type: 'separator' } ? never : T

export interface NavigationAccordionProps<T extends NavigationAccordionItem = NavigationAccordionItem> extends Omit<AccordionOptions, 'onValueChange'> {
  items?: T[]
  /**
   * The open sections' values, at the top level. Nested sections keep their own state.
   * Can be bound with `v-model`, as `value` is with `v-model:value`.
   * Without it or `defaultValue`, the sections that hold the current page start open.
   */
  modelValue?: string[]
  /**
   * The icon displayed on the sections.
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
  color?: NavigationAccordion['variants']['color']
  /**
   * @defaultValue 'pill'
   */
  variant?: NavigationAccordion['variants']['variant']
  /** Display a line next to the current page's link in a section. */
  highlight?: boolean
  /**
   * @defaultValue 'primary'
   */
  highlightColor?: NavigationAccordion['variants']['highlightColor']
  class?: any
  ui?: NavigationAccordion['slots']
}

export interface NavigationAccordionEmits {
  'update:modelValue': [value: string[]]
  'update:value': [value: string[]]
  /** Runs when top-level sections want to open or close. `details.reason` says why, and `details.cancel()` stops it. */
  'valueChange': [value: string[], details: ChangeDetails<AccordionValueChangeReason>]
}

type SlotProps<T> = (props: { item: T, index: number, active: boolean, open: boolean, ui: NavigationAccordion['ui'] }) => VNode[]

export type NavigationAccordionSlots<
  A extends NavigationAccordionItem = NavigationAccordionItem,
  T extends ItemOf<A> = ItemOf<A>
> = {
  'item'?: SlotProps<T>
  'item-leading'?: SlotProps<T>
  'item-label'?: (props: { item: T, index: number, active: boolean, open: boolean }) => VNode[]
  'item-trailing'?: SlotProps<T>
}
& DynamicSlots<MergeTypes<T>, 'label', { index: number, active: boolean, open: boolean }>
& DynamicSlots<MergeTypes<T>, 'leading' | 'trailing', { index: number, active: boolean, open: boolean, ui: NavigationAccordion['ui'] }>

</script>

<script setup lang="ts" generic="T extends NavigationAccordionItem">
import { computed, h, mergeProps, nextTick } from 'vue'
import { accordion } from '@ui-sdk/core/accordion'
import { Accordion as Root, AccordionItem as Item, AccordionHeader as Header, AccordionTrigger as Trigger, AccordionPanel as Panel, createAccordionController } from '@ui-sdk/vue/accordion'
import { createReusableTemplate } from '@vueuse/core'
import { useRoute } from '#imports'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { useSidebar } from '../composables/useSidebar'
import { pickLinkProps } from '../utils/link'
import { getActionAttrs, getItemAttrs } from '../utils/attributes'
import { usePartsAs, usePartClasses } from '../utils/parts'
import { tv } from '../utils/tv'
import ULinkBase from './LinkBase.vue'
import ULink from './Link.vue'
import UAvatar from './Avatar.vue'
import UIcon from './Icon.vue'
import UBadge from './Badge.vue'
import UChip from './Chip.vue'
import UTooltip from './Tooltip.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<NavigationAccordionProps<T>>(), {
  externalIcon: true
})
const emits = defineEmits<NavigationAccordionEmits>()
const slots = defineSlots<NavigationAccordionSlots<T>>()

const props = useComponentProps<NavigationAccordionProps<T>>('navigationAccordion', _props, theme)

const { t } = useLocale()
const route = useRoute()
const appConfig = useThemeConfig() as NavigationAccordion['AppConfig']
const overrides = useComponentOverrides((ui: NavigationAccordion['AppConfig']['ui']) => ui.navigationAccordion)

const rootProps = useForwardProps(props, ['modelValue', 'value', 'multiple', 'collapsible', 'disabled', 'keepMounted', 'hiddenUntilFound', 'debug'])
// The nested sections share the options of the accordion, not its value
const nestedProps = useForwardProps(props, ['multiple', 'collapsible', 'disabled', 'keepMounted', 'hiddenUntilFound'])

// In a sidebar collapsed to its icons, the theme hides the labels from the sidebar's `data-collapsible`.
// Its state only gives each item a tooltip, and lets a section expand the sidebar
const sidebar = useSidebar()
const iconOnly = computed(() => !!sidebar?.iconOnly.value)

// The caller's controller or our own, so a template ref can open and close the top-level sections
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createAccordionController()
const controller = computed(() => props.controller ?? ownController)

// A list of links, not of headed sections: `ul`, `li` and a `div` header
const { root: AccordionRoot, item: AccordionItem, header: AccordionHeader } = usePartsAs(accordion, () => ({ root: 'ul', item: 'li', header: 'div' }), { root: ['div', Root], item: ['div', Item], header: ['h3', Header] })

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  variant: props.variant,
  highlight: props.highlight,
  highlightColor: props.highlightColor || props.color
}))

// The parts keep the classes bound below, which change per item and level, and take none from an Accordion around
usePartClasses([accordion], () => ({}))

const [DefineLabelTemplate, ReuseLabelTemplate] = createReusableTemplate<{ item: NavigationAccordionLinkItem, index: number, active: boolean, open: boolean, chevron?: boolean }>({
  props: { item: Object, index: Number, active: Boolean, open: Boolean, chevron: Boolean }
})
const [DefineListTemplate, ReuseListTemplate] = createReusableTemplate<{ items: NavigationAccordionItem[], level: number, path: string }>({
  props: { items: Array, level: Number, path: String }
})
const [DefineEntryTemplate, ReuseEntryTemplate] = createReusableTemplate<{ item: NavigationAccordionLinkItem, index: number, level: number, value: string }>({
  props: { item: Object, index: Number, level: Number, value: String }
})

function slotName(item: NavigationAccordionLinkItem, suffix?: string) {
  return (item.slot ? (suffix ? `${item.slot}-${suffix}` : item.slot) : (suffix ? `item-${suffix}` : 'item')) as keyof NavigationAccordionSlots<T>
}

// The classes of UI SDK's parts, which set their own `data-slot`: the first level is the accordion, a nested one the list of a section
function listClass(level: number) {
  return level === 0 ? ui.value.accordion({ class: props.ui?.accordion }) : ui.value.childList({ class: props.ui?.childList })
}

function sectionClass(slot: 'item' | 'header', item: NavigationAccordionLinkItem, level: number) {
  return slot === 'item'
    ? ui.value.item({ class: [props.ui?.item, item.ui?.item, level > 0 && ui.value.childItem({ class: [props.ui?.childItem, item.ui?.childItem] })] })
    : ui.value.header({ class: [props.ui?.header, item.ui?.header] })
}

function isLink(item: NavigationAccordionLinkItem) {
  return !!(item.to || item.href)
}

function valueOf(item: NavigationAccordionLinkItem, path: string, index: number) {
  return item.value ?? (path ? `${path}-${index}` : String(index))
}

// Whether a link is the current page, or one of its descendants is. Only string `to` are matched: an object route needs the router to resolve
function holdsCurrentPage(item: NavigationAccordionLinkItem): boolean {
  return !!item.active || (typeof item.to === 'string' && item.to === (route?.path ?? route?.fullPath?.split(/[?#]/)[0])) || !!item.children?.some(holdsCurrentPage)
}

// The sections of a level that hold the current page, open at first
function openSections(items: NavigationAccordionItem[] | undefined, path: string): string[] {
  return (items ?? []).flatMap((entry, index) => {
    if (entry.type === 'separator') {
      return []
    }
    if (entry.type === 'group') {
      return openSections(entry.items, path ? `${path}-${index}` : String(index))
    }
    return entry.children?.length && entry.children.some(holdsCurrentPage) ? [valueOf(entry, path, index)] : []
  })
}

const defaultValue = computed(() => props.defaultValue ?? openSections(props.items, ''))

function tooltipOf(item: NavigationAccordionLinkItem): TooltipProps | undefined {
  // A disabled button can't be focused, so keyboard users would never reach its tooltip
  if (item.disabled) {
    return
  }
  // In a collapsed sidebar, every item shows its label beside it as a tooltip
  if (iconOnly.value) {
    return { delay: 0, content: { side: 'inline-end' }, text: item.label, ...(typeof item.tooltip === 'object' ? item.tooltip : {}) }
  }
  if (item.tooltip) {
    return { text: item.label, ...(typeof item.tooltip === 'object' ? item.tooltip : {}) }
  }
}

// Pressing a section of a collapsed sidebar expands the sidebar and opens the section, instead of toggling its hidden panel
function expandSidebar(event: Event, value: string) {
  if (!iconOnly.value) {
    return
  }
  event.stopImmediatePropagation()
  event.preventDefault()
  // The trigger renders again without its tooltip once expanded, so keep focus on it
  const focused = event.currentTarget === document.activeElement
  sidebar?.setOpen(true)
  if (!controller.value.isOpen(value)) {
    controller.value.open(value)
  }
  if (focused) {
    nextTick(() => controller.value.focus(value))
  }
}

// Wraps an item in a `UTooltip` when it has one
const MaybeTooltip: FunctionalComponent<{ tooltip?: TooltipProps }> = (p, { slots: s }) => p.tooltip ? h(UTooltip, p.tooltip as Record<string, any>, s) : s.default?.()

defineExpose({
  /** The controller of the top-level sections: `open()`, `close()`, `toggle()`, `openAll()`, `closeAll()`, `setValue()`, `getValue()`, `isOpen()` and `focus()`. */
  controller
})
</script>

<template>
  <!-- What a link or a trigger shows: leading, label, trailing -->
  <DefineLabelTemplate v-slot="{ item, index, active, open, chevron }">
    <slot
      :name="slotName(item)"
      :item="(item as any)"
      :index="index"
      :active="active"
      :open="open"
      :ui="ui"
    >
      <slot
        :name="slotName(item, 'leading')"
        :item="(item as any)"
        :index="index"
        :active="active"
        :open="open"
        :ui="ui"
      >
        <UAvatar v-if="item.avatar" size="3xs" v-bind="item.avatar" data-slot="navigation-accordion-link-leading-avatar" :class="ui.linkLeadingAvatar({ class: [props.ui?.linkLeadingAvatar, item.ui?.linkLeadingAvatar] })" />
        <UChip
          v-else-if="item.icon && item.chip"
          size="sm"
          inset
          v-bind="typeof item.chip === 'object' ? item.chip : {}"
          data-slot="navigation-accordion-link-leading-chip"
          :class="ui.linkLeadingChip({ class: [props.ui?.linkLeadingChip, item.ui?.linkLeadingChip] })"
        >
          <UIcon :name="item.icon" data-slot="navigation-accordion-link-icon" :class="ui.linkIcon({ class: [props.ui?.linkIcon, item.ui?.linkIcon], active, disabled: !!item.disabled })" />
        </UChip>
        <UIcon v-else-if="item.icon" :name="item.icon" data-slot="navigation-accordion-link-icon" :class="ui.linkIcon({ class: [props.ui?.linkIcon, item.ui?.linkIcon], active, disabled: !!item.disabled })" />
      </slot>

      <span v-if="item.label || !!slots[slotName(item, 'label')]" data-slot="navigation-accordion-link-label" :class="ui.linkLabel({ class: [props.ui?.linkLabel, item.ui?.linkLabel] })">
        <slot :name="slotName(item, 'label')" :item="(item as any)" :index="index" :active="active" :open="open">
          {{ item.label }}
        </slot>

        <UIcon v-if="item.target === '_blank' && props.externalIcon !== false" :name="typeof props.externalIcon === 'string' ? props.externalIcon : appConfig.ui.icons.external" data-slot="navigation-accordion-link-label-external-icon" :class="ui.linkLabelExternalIcon({ class: [props.ui?.linkLabelExternalIcon, item.ui?.linkLabelExternalIcon] })" />
      </span>

      <span v-if="(item.badge || item.badge === 0) || chevron || item.trailingIcon || !!slots[slotName(item, 'trailing')]" data-slot="navigation-accordion-link-trailing" :class="ui.linkTrailing({ class: [props.ui?.linkTrailing, item.ui?.linkTrailing] })">
        <slot
          :name="slotName(item, 'trailing')"
          :item="(item as any)"
          :index="index"
          :active="active"
          :open="open"
          :ui="ui"
        >
          <UBadge
            v-if="item.badge || item.badge === 0"
            color="neutral"
            variant="outline"
            size="sm"
            v-bind="(typeof item.badge === 'string' || typeof item.badge === 'number') ? { label: item.badge } : item.badge"
            data-slot="navigation-accordion-link-trailing-badge"
            :class="ui.linkTrailingBadge({ class: [props.ui?.linkTrailingBadge, item.ui?.linkTrailingBadge] })"
          />

          <UIcon v-if="chevron || item.trailingIcon" :name="(chevron ? props.trailingIcon : undefined) || item.trailingIcon || appConfig.ui.icons.chevronDown" data-slot="navigation-accordion-link-trailing-icon" :class="ui.linkTrailingIcon({ class: [props.ui?.linkTrailingIcon, item.ui?.linkTrailingIcon] })" />
        </slot>
      </span>
    </slot>
  </DefineLabelTemplate>

  <!-- A link, or a section: a header with its trigger, and a panel with the nested links -->
  <DefineEntryTemplate v-slot="{ item, index, level, value }">
    <ULink v-slot="{ active: linkActive, ...linkProps }" v-bind="isLink(item) ? pickLinkProps(item as Omit<NavigationAccordionLinkItem, 'type'>) : {}" custom>
      <AccordionItem
        v-if="item.children?.length"
        v-slot="{ state }"
        :value="value"
        :disabled="item.disabled"
        :class="sectionClass('item', item, level)"
      >
        <AccordionHeader :class="sectionClass('header', item, level)">
          <template v-if="isLink(item)">
            <MaybeTooltip :tooltip="tooltipOf(item)">
              <ULinkBase v-bind="mergeProps(linkProps, { onClick: item.onSelect })" :aria-current="linkActive || item.active ? 'page' : undefined" data-slot="navigation-accordion-link" :class="ui.link({ class: [props.ui?.link, item.ui?.link, item.class], active: linkActive || !!item.active, disabled: !!item.disabled, level: level > 0 })">
                <ReuseLabelTemplate :item="item" :index="index" :active="linkActive || !!item.active" :open="state.open" />
              </ULinkBase>
            </MaybeTooltip>

            <Trigger :aria-label="t('navigationMenu.more', { label: item.label ?? '' })" :class="ui.trigger({ class: [props.ui?.trigger, item.ui?.trigger], active: false, disabled: !!item.disabled, split: true })">
              <UIcon :name="props.trailingIcon || appConfig.ui.icons.chevronDown" data-slot="navigation-accordion-link-trailing-icon" :class="ui.linkTrailingIcon({ class: [props.ui?.linkTrailingIcon, item.ui?.linkTrailingIcon] })" />
            </Trigger>
          </template>

          <MaybeTooltip v-else :tooltip="tooltipOf(item)">
            <Trigger v-bind="getActionAttrs(item)" :class="ui.trigger({ class: [props.ui?.trigger, item.ui?.trigger, item.class], active: !!item.active, disabled: !!item.disabled })" @click.capture="expandSidebar($event, value)">
              <ReuseLabelTemplate :item="item" :index="index" :active="!!item.active" :open="state.open" :chevron="true" />
            </Trigger>
          </MaybeTooltip>
        </AccordionHeader>

        <Panel :class="ui.panel({ class: [props.ui?.panel, item.ui?.panel] })">
          <ReuseListTemplate :items="item.children" :level="level + 1" :path="value" />
        </Panel>
      </AccordionItem>

      <li v-else data-slot="navigation-accordion-item" :class="ui.item({ class: [props.ui?.item, item.ui?.item, level > 0 && ui.childItem({ class: [props.ui?.childItem, item.ui?.childItem] })] })">
        <MaybeTooltip :tooltip="tooltipOf(item)">
          <ULinkBase v-bind="mergeProps(isLink(item) ? getItemAttrs(item) : getActionAttrs(item), linkProps, { onClick: item.onSelect })" :disabled="item.disabled" :aria-current="linkActive || item.active ? 'page' : undefined" data-slot="navigation-accordion-link" :class="ui.link({ class: [props.ui?.link, item.ui?.link, item.class], active: linkActive || !!item.active, disabled: !!item.disabled, level: level > 0 })">
            <ReuseLabelTemplate :item="item" :index="index" :active="linkActive || !!item.active" :open="false" />
          </ULinkBase>
        </MaybeTooltip>
      </li>
    </ULink>
  </DefineEntryTemplate>

  <!-- One level: an accordion of its sections, with links, groups and separators between them -->
  <DefineListTemplate v-slot="{ items: entries, level, path }">
    <AccordionRoot
      v-bind="level === 0 ? { ...rootProps, defaultValue: (rootProps.modelValue ?? rootProps.value) === undefined ? defaultValue : undefined } : { ...nestedProps, defaultValue: openSections(entries, path) }"
      :controller="level === 0 ? controller : undefined"
      :class="listClass(level)"
      @update:model-value="level === 0 && emits('update:modelValue', $event)"
      @update:value="level === 0 && emits('update:value', $event)"
      @value-change="(value: string[], details: ChangeDetails<AccordionValueChangeReason>) => level === 0 && emits('valueChange', value, details)"
    >
      <template v-for="(entry, index) in entries" :key="(entry as NavigationAccordionLinkItem).value ?? index">
        <li v-if="entry.type === 'separator'" aria-hidden="true" data-slot="navigation-accordion-separator" :class="ui.separator({ class: [props.ui?.separator, entry.class] })" />

        <li v-else-if="entry.type === 'group'" data-slot="navigation-accordion-group" :class="ui.group({ class: [props.ui?.group, entry.class] })">
          <span v-if="entry.label" data-slot="navigation-accordion-group-label" :class="ui.groupLabel({ class: props.ui?.groupLabel })">{{ entry.label }}</span>

          <ul :aria-label="entry.label" data-slot="navigation-accordion-group-list" :class="ui.groupList({ class: props.ui?.groupList })">
            <ReuseEntryTemplate
              v-for="(item, itemIndex) in entry.items"
              :key="item.value ?? itemIndex"
              :item="item"
              :index="itemIndex"
              :level="level + 1"
              :value="valueOf(item, path ? `${path}-${index}` : String(index), itemIndex)"
            />
          </ul>
        </li>

        <ReuseEntryTemplate v-else :item="(entry as NavigationAccordionLinkItem)" :index="index" :level="level" :value="valueOf(entry as NavigationAccordionLinkItem, path, index)" />
      </template>
    </AccordionRoot>
  </DefineListTemplate>

  <nav data-slot="navigation-accordion" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <ReuseListTemplate :items="(props.items as NavigationAccordionItem[])" :level="0" path="" />
  </nav>
</template>
