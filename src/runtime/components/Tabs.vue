<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { TabsOptions, TabsIndicatorProps, TabsPanelState, TabsValueChangeReason } from '@ui-sdk/vue/tabs'
import theme from '../theme/tabs'
import type { AvatarProps } from './Avatar.vue'
import type { BadgeProps } from './Badge.vue'
import type { IconProps } from './Icon.vue'
import type { LinkProps, LinkPropsKeys } from './Link.vue'
import type { DynamicSlots, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Tabs = ComponentConfig<typeof theme, AppConfig, 'tabs'>

export type { TabsValueChangeReason, TabsChangeOptions, TabsDirection, TabsOrientation, TabsState, TabsIndicatorState, TabsListState, TabsPanelState, TabsTabIconState, TabsTabState, TabsIndicatorProps } from '@ui-sdk/vue/tabs'

interface TabsItemBase extends Pick<LinkProps, LinkPropsKeys>, AriaDataAttributes {
  label?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** Flips the icon in right-to-left text, for icons that point a way, like arrows and chevrons. */
  mirror?: boolean
  avatar?: AvatarProps
  /**
   * Display a badge on the item.
   * `{ size: 'sm', color: 'neutral', variant: 'outline' }`{lang="ts-type"}
   */
  badge?: string | number | BadgeProps
  slot?: string
  content?: string
  /**
   * Identifies the tab and pairs it with its panel. Always a string, defaults to the index as a string.
   * Also the Vue `key` of the item, so a stable value keeps a panel and its local state
   * when items are added, removed or reordered.
   */
  value?: string
  /** Keeps the tab focusable but stops it from being selected. */
  disabled?: boolean
  /** Whether the panel stays in the page, hidden, while its tab isn't selected. Overrides the tabs'. */
  keepMounted?: boolean
  /** Whether the panel stays findable with `hidden="until-found"` while its tab isn't selected. Overrides the tabs'. */
  hiddenUntilFound?: boolean
  class?: any
  ui?: Partial<Pick<Tabs['slots'], 'tab' | 'tabIcon' | 'leadingAvatar' | 'label' | 'trailingBadge' | 'panel'>>
}

/**
 * A tab and its panel, with the custom fields `TMeta` adds, like `TabsItem<{ count: number }>`.
 * They reach the slots typed.
 */
export type TabsItem<TMeta extends object = {}> = TabsItemBase & TMeta

export interface TabsProps<T extends LooseItem<TabsItem> = TabsItem> extends Omit<TabsOptions, 'value' | 'defaultValue' | 'onValueChange'> {
  /**
   * The element each part should render as. A single value is the root.
   * @defaultValue { root: 'div', list: 'div', panel: 'div' }
   */
  as?: PartTag | { root?: PartTag, list?: PartTag, panel?: PartTag }
  items?: T[]
  /** The selected tab's value. Can be bound with `v-model`. `null` selects nothing. */
  modelValue?: string | null
  /** The tab selected at first, when uncontrolled. Defaults to the first enabled tab. */
  defaultValue?: string | null
  /**
   * @defaultValue 'primary'
   */
  color?: Tabs['variants']['color']
  /**
   * @defaultValue 'pill'
   */
  variant?: Tabs['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Tabs['variants']['size']
  /** Render the tabs with equal padding on all sides. */
  square?: boolean
  /**
   * Render the panels, can be disabled to only render the list of tabs.
   * @defaultValue true
   */
  panel?: boolean
  /** Whether the panels stay in the page, hidden, while their tab isn't selected. */
  keepMounted?: boolean
  /** The marker of the selected tab. With `followHover` it follows the tab under the pointer. */
  indicator?: TabsIndicatorProps
  class?: any
  ui?: Tabs['slots']
}

export interface TabsEmits {
  'update:modelValue': [value: string | null]
  'valueChange': [value: string | null, details: ChangeDetails<TabsValueChangeReason>]
}

type SlotProps<T extends LooseItem<TabsItem>> = (props: { item: T, index: number, selected: boolean, ui: Tabs['ui'] }) => VNode[]

export type TabsSlots<T extends LooseItem<TabsItem> = TabsItem> = {
  'leading'?: SlotProps<T>
  'default'?(props: { item: T, index: number, selected: boolean }): VNode[]
  'trailing'?: SlotProps<T>
  'panel'?(props: { item: T, index: number, selected: boolean, ui: Tabs['ui'] }): VNode[]
  'list-leading'?(props?: {}): VNode[]
  'list-trailing'?(props?: {}): VNode[]
} & DynamicSlots<T, undefined, { index: number, selected: boolean, ui: Tabs['ui'] }>

</script>

<script setup lang="ts" generic="T extends LooseItem<TabsItem>">
import { computed, mergeProps } from 'vue'
import { tabs } from '@ui-sdk/core/tabs'
import { createTabsController, Tabs as Root, TabsList as List, TabsIndicator, TabsTab, TabsTabIcon, TabsPanel as Panel } from '@ui-sdk/vue/tabs'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { omit } from '../utils'
import { getItemAttrs } from '../utils/attributes'
import { pickLinkProps, LinkSlot } from '../utils/link'
import { usePartsAs } from '../utils/parts'
import { tv } from '../utils/tv'
import { getAvatarSize, getBadgeSize } from '../utils/size'
import { useTabsParts } from '../parts/tabs'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UBadge from './Badge.vue'
import ULink from './Link.vue'
import ULinkBase from './LinkBase.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TabsProps<T>>(), {
  orientation: 'horizontal',
  panel: true
})
const emits = defineEmits<TabsEmits>()
const slots = defineSlots<TabsSlots<T>>()

const props = useComponentProps<TabsProps<T>>('tabs', _props, theme)

const overrides = useComponentOverrides((ui: Tabs['AppConfig']['ui']) => ui.tabs)

// The attributes land on the root, except the accessible name: it is the list's, the element with the `tablist` role
const rootProps = useForwardProps(props, ['defaultValue', 'orientation', 'activation', 'loop', 'hiddenUntilFound', 'debug'])

// The parts whose element `as` can change, ready-made for their own element
const { root: TabsRoot, list: TabsList, panel: TabsPanel } = usePartsAs(tabs, () => props.as, { root: ['div', Root], list: ['div', List], panel: ['div', Panel] })

// The caller's controller or our own, exposed to select a tab from a template ref
// Read through a computed, like Tree's, so a controller passed later or swapped takes over
const ownController = createTabsController()
const controller = computed(() => props.controller ?? ownController)

const avatarSize = computed(() => getAvatarSize(props.size))
const badgeSize = computed(() => getBadgeSize(props.size))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  variant: props.variant,
  size: props.size,
  orientation: props.orientation,
  square: props.square
}))

// The parts take the classes of their theme slot from here
useTabsParts(ui, () => props.ui)

defineExpose({
  /** The controller of the tabs: `select(value)`, `setValue(value)`, `getValue()` and `focus()`. */
  controller
})
</script>

<template>
  <TabsRoot
    v-bind="{ ...omit($attrs, ['aria-label', 'aria-labelledby']), ...rootProps }"
    :value="props.modelValue"
    :controller="controller"
    :class="props.class"
    data-slot="tabs"
    @update:value="emits('update:modelValue', $event)"
    @value-change="(value: string | null, details: ChangeDetails<TabsValueChangeReason>) => emits('valueChange', value, details)"
  >
    <TabsList :aria-label="($attrs['aria-label'] as string)" :aria-labelledby="($attrs['aria-labelledby'] as string)">
      <TabsIndicator v-bind="props.indicator" />

      <slot name="list-leading" />

      <component
        :is="item.to || item.href ? ULink : LinkSlot"
        v-for="(item, index) of props.items"
        :key="item.value ?? index"
        v-slot="{ href, navigate, rel, target, isExternal, ...link }"
        v-bind="item.to || item.href ? omit(pickLinkProps(item), ['as', 'type', 'disabled', 'onClick']) : {}"
        custom
      >
        <TabsTab v-bind="getItemAttrs(item)" :value="item.value ?? String(index)" :disabled="item.disabled" :class="item.ui?.tab">
          <template v-if="href" #render="{ props: partProps, children }">
            <ULinkBase v-bind="mergeProps(omit(link, ['as', 'type', 'disabled', 'active']), partProps, { href, rel, target, navigate, isExternal })">
              <component :is="children" />
            </ULinkBase>
          </template>

          <template #default="{ state }">
            <slot name="leading" :item="item" :index="index" :selected="state.selected" :ui="ui">
              <TabsTabIcon v-if="item.icon" :mirror="item.mirror" :class="item.ui?.tabIcon">
                <template #render="{ props: partProps }">
                  <UIcon :name="item.icon" v-bind="partProps" />
                </template>
              </TabsTabIcon>
              <UAvatar v-else-if="item.avatar" :size="avatarSize" v-bind="item.avatar" data-slot="tabs-leading-avatar" :class="ui.leadingAvatar({ class: [props.ui?.leadingAvatar, item.ui?.leadingAvatar] })" />
            </slot>

            <span v-if="item.label || !!slots.default" data-slot="tabs-label" :class="ui.label({ class: [props.ui?.label, item.ui?.label] })">
              <slot :item="item" :index="index" :selected="state.selected">{{ item.label }}</slot>
            </span>

            <slot name="trailing" :item="item" :index="index" :selected="state.selected" :ui="ui">
              <UBadge
                v-if="item.badge || item.badge === 0"
                color="neutral"
                variant="outline"
                :size="badgeSize"
                v-bind="(typeof item.badge === 'string' || typeof item.badge === 'number') ? { label: item.badge } : item.badge"
                data-slot="tabs-trailing-badge"
                :class="ui.trailingBadge({ class: [props.ui?.trailingBadge, item.ui?.trailingBadge] })"
              />
            </slot>
          </template>
        </TabsTab>
      </component>

      <slot name="list-trailing" />
    </TabsList>

    <template v-if="props.panel">
      <TabsPanel
        v-for="(item, index) of props.items"
        :key="item.value ?? index"
        v-slot="{ state }: { state: TabsPanelState }"
        :value="item.value ?? String(index)"
        :keep-mounted="item.keepMounted ?? props.keepMounted"
        :hidden-until-found="item.hiddenUntilFound"
        :class="[item.ui?.panel, item.class]"
      >
        <slot :name="((item.slot || 'panel') as keyof TabsSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :selected="state.selected" :ui="ui">
          {{ item.content }}
        </slot>
      </TabsPanel>
    </template>
  </TabsRoot>
</template>
