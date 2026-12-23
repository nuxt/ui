<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { ToolbarOptions, ToolbarButtonState } from '@ui-sdk/vue/toolbar'
import type { TogglePressedChangeReason } from '@ui-sdk/vue/toggle'
import theme from '../theme/toolbar'
import type { ButtonProps } from './Button.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { MenuItem, MenuProps } from './Menu.vue'
import type { TooltipProps } from './Tooltip.vue'
import type { DynamicSlots, MergeTypes, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Toolbar = ComponentConfig<typeof theme, AppConfig, 'toolbar'>

export type { ToolbarOrientation, ToolbarState, ToolbarButtonState, ToolbarGroupState, ToolbarInputState, ToolbarLinkState, ToolbarSeparatorState } from '@ui-sdk/vue/toolbar'

interface ToolbarControl extends AriaDataAttributes {
  /** A tooltip on the control. An icon-only control without an `aria-label` takes its `text` as its name. */
  'tooltip'?: TooltipProps
  /** The accessible name of a control without a label, like an icon alone. */
  'aria-label'?: string
  /**
   * Whether a disabled control stays reachable with the arrow keys, so a tooltip can say why.
   * @defaultValue true
   */
  'focusableWhenDisabled'?: boolean
  /** The name of a slot to render this control with. */
  'slot'?: string
  'class'?: any
}

/**
 * A button. With `to` or `href` it is a link. `TMeta` adds custom fields, like `ToolbarButtonItem<{ id: number }>`.
 * They reach the item slots typed, not the element: only Button props and `aria-*` / `data-*` do.
 */
export type ToolbarButtonItem<TMeta extends object = {}> = Omit<ButtonProps, 'type' | 'class'> & ToolbarControl & {
  type?: 'button'
} & TMeta

/** A button that stays pressed, like Bold. Toggles also join the toolbar from its default slot, as `UToggle` and `UToggleGroup`. */
export type ToolbarToggleItem<TMeta extends object = {}> = Omit<ButtonProps, LinkPropsKeys | 'type' | 'class' | 'onClick'> & ToolbarControl & {
  type: 'toggle'
  /** Identifies the toggle. */
  value?: string
  /** Whether the toggle is pressed. Pass it to control the toggle. */
  pressed?: boolean
  /** Whether the toggle starts pressed, when uncontrolled. */
  defaultPressed?: boolean
  /** Runs when the toggle wants to change. `details.cancel()` stops it. */
  onPressedChange?: (pressed: boolean, details: ChangeDetails<TogglePressedChangeReason>) => void
} & TMeta

/** A button that opens a menu of `items`, UI SDK's `MenuData`. Down opens it in a horizontal toolbar. */
export type ToolbarMenuItem<TMeta extends object = {}> = Omit<ButtonProps, LinkPropsKeys | 'type' | 'class'> & ToolbarControl & {
  type?: 'menu'
  items: MenuItem[]
  /** The props of the menu: its `content`, `arrow`, `size`, `checkedIcon`... */
  menu?: Omit<MenuProps, 'items'>
} & TMeta

export interface ToolbarGroup<TMeta extends object = {}> extends AriaDataAttributes {
  type: 'group'
  /** The name of the group, read by screen readers. */
  label?: string
  /** Disables every control in the group. They stay focusable with `aria-disabled`. */
  disabled?: boolean
  items: LooseItem<ToolbarControlItem<TMeta>>[]
  class?: any
}

export interface ToolbarSeparator extends AriaDataAttributes {
  type: 'separator'
  class?: any
}

export type ToolbarControlItem<TMeta extends object = {}> = ToolbarButtonItem<TMeta> | ToolbarToggleItem<TMeta> | ToolbarMenuItem<TMeta>

/**
 * A control (a button, a link, a toggle or a menu), a group of controls or a separator.
 */
export type ToolbarItem<TMeta extends object = {}> = LooseItem<ToolbarControlItem<TMeta> | ToolbarGroup<TMeta> | ToolbarSeparator>

// The controls of the toolbar, at any depth: what the item slots receive
type ControlOf<I> = I extends { type: 'separator' } ? never
  : I extends { type: 'group', items: readonly (infer N)[] } ? ControlOf<N>
    : I

export interface ToolbarProps<T extends readonly ToolbarItem<any>[] = ToolbarItem<any>[]> extends Omit<ToolbarOptions, 'debug'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /** The controls of the toolbar: buttons, links, `{ type: 'toggle' }`, menus (with `items`), `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T
  /**
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color']
  /**
   * @defaultValue 'ghost'
   */
  variant?: ButtonProps['variant']
  /**
   * The color of a pressed toggle.
   * @defaultValue 'primary'
   */
  activeColor?: ButtonProps['color']
  /**
   * The variant of a pressed toggle.
   * @defaultValue 'soft'
   */
  activeVariant?: ButtonProps['variant']
  /**
   * @defaultValue 'md'
   */
  size?: ButtonProps['size']
  /** Logs every state change with its reason to the console, in development builds. */
  debug?: boolean
  class?: any
  ui?: Toolbar['slots']
}

type ItemSlotProps<I> = {
  item: I
  index: number
  /** Whether it is pressed, on a `toggle` item. */
  pressed?: boolean
  /** Whether it is partly pressed, on a `toggle` item. */
  mixed?: boolean
} & ToolbarButtonState

export type ToolbarSlots<T extends readonly ToolbarItem<any>[] = ToolbarItem<any>[], I extends object = Extract<ControlOf<T[number]>, object>> = {
  /** After the items: anything that joins the toolbar, like `UToggle`, `UToggleGroup` or the parts of `@nuxt/ui/toolbar`. */
  default?(props?: {}): VNode[]
  /** Replaces a control. What it renders becomes a toolbar button, so it joins the arrow keys. */
  item?(props: ItemSlotProps<I>): VNode[]
} & DynamicSlots<MergeTypes<I>, undefined, Omit<ItemSlotProps<I>, 'item'>>
</script>

<script setup lang="ts" generic="T extends readonly ToolbarItem<any>[]">
import { computed, mergeProps } from 'vue'
import { Toolbar as Root, ToolbarButton, ToolbarLink, ToolbarGroup as ToolbarGroupPart, ToolbarSeparator as ToolbarSeparatorPart, createToolbarController } from '@ui-sdk/vue/toolbar'
import { Toggle } from '@ui-sdk/vue/toggle'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { getItemAttrs } from '../utils/attributes'
import { getItemButtonProps } from '../utils/button'
import { Slot } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useToolbarParts } from '../parts/toolbar'
import UButton from './Button.vue'
import UMenu from './Menu.vue'
import UTooltip from './Tooltip.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ToolbarProps<T>>(), {
  color: 'neutral',
  variant: 'ghost',
  activeColor: 'primary',
  activeVariant: 'soft'
})
const slots = defineSlots<ToolbarSlots<T>>()

const props = useComponentProps<ToolbarProps<T>>('toolbar', _props, theme)

const overrides = useComponentOverrides((ui: Toolbar['AppConfig']['ui']) => ui.toolbar)

const rootProps = useForwardProps(props, ['orientation', 'loop', 'disabled', 'debug'])

// The caller's controller or our own, exposed to focus the toolbar from a template ref
// Read through a computed, like Tree's, so a controller passed later or swapped takes over
const ownController = createToolbarController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation
}))

// The parts take the classes of their theme slot from here
useToolbarParts(ui, () => props.ui)

// A toggle's state has no orientation: the item slots get the toolbar's
const orientation = computed(() => props.orientation === 'vertical' ? 'vertical' as const : 'horizontal' as const)

// What a control passes to its button: the toolbar's defaults, then the item's Button props and `aria-*` / `data-*`,
// without what the part takes. Its other fields, like the custom ones of `TMeta`, stay off the element
const controlKeys = ['type', 'disabled', 'focusableWhenDisabled', 'class']

function buttonProps(item: Record<string, any>) {
  return {
    color: props.color,
    variant: props.variant,
    activeColor: props.activeColor,
    activeVariant: props.activeVariant,
    size: props.size,
    // An icon-only control is named by its tooltip, unless it has a name of its own
    ...(item.label || item['aria-label'] || !item.tooltip?.text ? {} : { 'aria-label': item.tooltip.text }),
    ...getItemButtonProps(item, controlKeys)
  }
}

// A tooltip around the control's button, or nothing: `Slot` hands the button through as it is.
// A disabled control keeps its tooltip to say why, like UI SDK's. Only a natively disabled one, which can't take focus, turns it off
function tooltipProps(item: Record<string, any>) {
  return item.tooltip ? { disabled: !!item.disabled && item.focusableWhenDisabled === false, ...item.tooltip } : {}
}

function slotName(item: { slot?: string }) {
  return (item.slot || 'item') as 'item'
}

function isMenu(item: Record<string, any>) {
  return item.type !== 'group' && Array.isArray(item.items)
}

// `any`: the item slots are typed from `items`, which the template can't follow through a reusable template
const [DefineControlTemplate, ReuseControlTemplate] = createReusableTemplate<{ item: any, index: number }>({
  props: {
    item: { type: Object, required: true },
    index: { type: Number, required: true }
  }
})

defineExpose({
  /** The controller of the toolbar: `focus()` moves focus to its active control. */
  controller
})
</script>

<!-- eslint-disable vue/no-template-shadow -->
<template>
  <DefineControlTemplate v-slot="{ item, index }">
    <Toggle
      v-if="item.type === 'toggle'"
      :value="item.value"
      :pressed="item.pressed"
      :default-pressed="item.defaultPressed"
      :disabled="item.disabled"
      :focusable-when-disabled="item.focusableWhenDisabled"
      @pressed-change="(pressed, details) => item.onPressedChange?.(pressed, details)"
    >
      <template #render="{ props: part, state }">
        <Slot v-if="!!slots[slotName(item)]" v-bind="mergeProps(getItemAttrs(item), part)" :class="item.class">
          <slot
            :name="slotName(item)"
            :item="item"
            :index="index"
            :disabled="state.disabled"
            :orientation="orientation"
            :pressed="state.pressed"
            :mixed="state.mixed"
          />
        </Slot>
        <component :is="item.tooltip ? UTooltip : Slot" v-else v-bind="tooltipProps(item)">
          <UButton v-bind="mergeProps(buttonProps(item), part)" :active="state.pressed" :class="item.class" />
        </component>
      </template>
    </Toggle>

    <ToolbarLink v-else-if="(item.to || item.href) && !slots[slotName(item)]">
      <template #render="{ props: part }">
        <component :is="item.tooltip ? UTooltip : Slot" v-bind="tooltipProps(item)">
          <UButton v-bind="mergeProps(buttonProps(item), part)" :disabled="item.disabled" :focusable-when-disabled="item.disabled || undefined" :class="item.class" />
        </component>
      </template>
    </ToolbarLink>

    <component :is="isMenu(item) ? UMenu : Slot" v-else v-bind="isMenu(item) ? { size: props.size, ...item.menu, items: item.items } : {}">
      <ToolbarButton :disabled="item.disabled" :focusable-when-disabled="item.focusableWhenDisabled">
        <template #render="{ props: part, state }">
          <Slot v-if="!!slots[slotName(item)]" v-bind="mergeProps(getItemAttrs(item), part)" :class="item.class">
            <slot :name="slotName(item)" :item="item" :index="index" :disabled="state.disabled" :orientation="state.orientation" />
          </Slot>
          <component :is="item.tooltip ? UTooltip : Slot" v-else v-bind="tooltipProps(item)">
            <UButton v-bind="mergeProps(buttonProps(item), part)" :class="item.class" />
          </component>
        </template>
      </ToolbarButton>
    </component>
  </DefineControlTemplate>

  <Root v-bind="{ ...rootProps, ...$attrs }" :controller="controller" :class="props.class">
    <!-- The real root with another element: it provides the toolbar to the toggles inside, a part rebuilt with `createParts` doesn't -->
    <template v-if="props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <template v-for="(entry, index) in (props.items as unknown as Record<string, any>[] | undefined)" :key="index">
      <ToolbarSeparatorPart v-if="entry.type === 'separator'" v-bind="getItemAttrs(entry)" :class="entry.class" />

      <ToolbarGroupPart v-else-if="entry.type === 'group'" v-bind="getItemAttrs(entry)" :aria-label="entry.label ?? entry['aria-label']" :disabled="entry.disabled" :class="entry.class">
        <ReuseControlTemplate v-for="(item, itemIndex) in (entry.items as Record<string, any>[])" :key="itemIndex" :item="item" :index="itemIndex" />
      </ToolbarGroupPart>

      <ReuseControlTemplate v-else :item="entry" :index="index" />
    </template>

    <slot />
  </Root>
</template>
