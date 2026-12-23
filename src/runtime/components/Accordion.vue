<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { AccordionOptions, AccordionItemProps, AccordionItemState, AccordionTriggerProps, AccordionPanelProps, AccordionValueChangeReason } from '@ui-sdk/vue/accordion'
import theme from '../theme/accordion'
import type { IconProps } from './Icon.vue'
import type { DynamicSlots, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Accordion = ComponentConfig<typeof theme, AppConfig, 'accordion'>

export type { AccordionValueChangeReason, AccordionChangeOptions, AccordionState, AccordionItemState, AccordionHeaderState, AccordionTriggerState, AccordionPanelState, AccordionItemProps, AccordionTriggerProps, AccordionPanelProps } from '@ui-sdk/vue/accordion'

/**
 * An item of the accordion: the props of UI SDK's `AccordionItem`, with the fields Nuxt UI renders.
 */
interface AccordionItemBase extends Omit<AccordionItemProps, 'value'>, AriaDataAttributes {
  /**
   * Identifies the item: the accordion's value lists the open items' values. Defaults to the index, as a string.
   * Also the Vue `key` of the item, so a stable value keeps the state of a panel when items are added, removed or reordered.
   */
  value?: string
  label?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  slot?: string
  content?: string
  /** The trigger of the item: `disabled` stops presses on it alone, the item still opens from a controller. */
  trigger?: AccordionTriggerProps
  /** The panel of the item: `keepMounted` and `hiddenUntilFound` override the accordion's. */
  panel?: AccordionPanelProps
  class?: any
  ui?: Partial<Pick<Accordion['slots'], 'item' | 'header' | 'trigger' | 'leadingIcon' | 'label' | 'trailingIcon' | 'panel' | 'body'>>
}

/**
 * An item with the custom fields `TMeta` adds, like `AccordionItem<{ author: string }>`.
 * They reach the slots typed.
 */
export type AccordionItem<TMeta extends object = {}> = AccordionItemBase & TMeta

export interface AccordionProps<T extends LooseItem<AccordionItem> = AccordionItem> extends Omit<AccordionOptions, 'onValueChange'> {
  /**
   * The element each part should render as. A single value is the root.
   * @defaultValue { root: 'div', item: 'div', header: 'h3', panel: 'div' }
   */
  as?: PartTag | { root?: PartTag, item?: PartTag, header?: PartTag, panel?: PartTag }
  items?: T[]
  /** The open items' values. Can be bound with `v-model`, as `value` is with `v-model:value`. */
  modelValue?: string[]
  /**
   * The icon displayed on the right side of the trigger.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  class?: any
  ui?: Accordion['slots']
}

export interface AccordionEmits<T extends LooseItem<AccordionItem> = AccordionItem> {
  'update:modelValue': [value: string[]]
  'update:value': [value: string[]]
  /** Runs when items want to open or close, before the updates. `details.reason` says why, and `details.cancel()` stops it. */
  'valueChange': [value: string[], details: ChangeDetails<AccordionValueChangeReason>]
  /** Runs before an item opens or closes, before `valueChange`. `details.cancel()` stops the whole change. */
  'openChange': [open: boolean, details: ChangeDetails<AccordionValueChangeReason>, item: T]
  /** Runs once the panel of an item has finished opening or closing, after any animation. */
  'openChangeComplete': [open: boolean, item: T]
}

/**
 * What the slots of an item receive: the item, and the state of UI SDK's `AccordionItem`.
 */
interface AccordionItemSlotProps<T extends LooseItem<AccordionItem>> extends AccordionItemState {
  item: T
  ui: Accordion['ui']
}

type SlotProps<T extends LooseItem<AccordionItem>> = (props: AccordionItemSlotProps<T>) => VNode[]

export type AccordionSlots<T extends LooseItem<AccordionItem> = AccordionItem> = {
  default?: SlotProps<T>
  leading?: SlotProps<T>
  trailing?: SlotProps<T>
  panel?: SlotProps<T>
  body?: SlotProps<T>
} & DynamicSlots<T, 'body', Omit<AccordionItemSlotProps<T>, 'item'>>

</script>

<script setup lang="ts" generic="T extends LooseItem<AccordionItem>">
import { computed } from 'vue'
import { accordion } from '@ui-sdk/core/accordion'
import { Accordion as Root, AccordionItem as Item, AccordionHeader as Header, AccordionTrigger, AccordionPanel as Panel, createAccordionController } from '@ui-sdk/vue/accordion'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { usePartsAs } from '../utils/parts'
import { getItemAttrs } from '../utils/attributes'
import { tv } from '../utils/tv'
import { useAccordionParts } from '../parts/accordion'
import UIcon from './Icon.vue'

const _props = defineProps<AccordionProps<T>>()
const emits = defineEmits<AccordionEmits<T>>()
const slots = defineSlots<AccordionSlots<T>>()

const props = useComponentProps<AccordionProps<T>>('accordion', _props, theme)

const appConfig = useThemeConfig() as Accordion['AppConfig']
const overrides = useComponentOverrides((ui: Accordion['AppConfig']['ui']) => ui.accordion)

const rootProps = useForwardProps(props, ['modelValue', 'value', 'defaultValue', 'multiple', 'collapsible', 'disabled', 'keepMounted', 'hiddenUntilFound', 'debug'])

// The caller's controller or our own, so a template ref can always open and close items
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createAccordionController()
const controller = computed(() => props.controller ?? ownController)

// The parts whose element `as` can change, ready-made for their own element
const { root: AccordionRoot, item: AccordionItemPart, header: AccordionHeader, panel: AccordionPanel } = usePartsAs(accordion, () => props.as, { root: ['div', Root], item: ['div', Item], header: ['h3', Header], panel: ['div', Panel] })

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// The parts take the classes of their theme slot from here
useAccordionParts(ui, () => props.ui)

// A function and not a computed: slots aren't reactive in production, so it reads them on each render
function hasPanel(item: T) {
  return !!(item.content || slots.panel || slots.body || (item.slot && (slots[item.slot as keyof AccordionSlots<T>] || slots[`${item.slot}-body` as keyof AccordionSlots<T>])))
}

// What the slots of an item receive. UI SDK's own `index` is -1 until the item is in the page, ours is the one of `items`.
function slotProps<I extends T>(item: I, index: number, state: AccordionItemState) {
  return { item, index, open: state.open, disabled: state.disabled, ui: ui.value }
}

function onOpenChange(item: T, open: boolean, details: ChangeDetails<AccordionValueChangeReason>) {
  item.onOpenChange?.(open, details)
  emits('openChange', open, details, item)
}

function onOpenChangeComplete(item: T, open: boolean) {
  item.onOpenChangeComplete?.(open)
  emits('openChangeComplete', open, item)
}

defineExpose({
  /** The controller of the accordion: `open()`, `close()`, `toggle()`, `openAll()`, `closeAll()`, `setValue()`, `getValue()`, `isOpen()` and `focus()`. */
  controller
})
</script>

<template>
  <AccordionRoot
    v-bind="rootProps"
    :controller="controller"
    :class="props.class"
    @value-change="(value: string[], details: ChangeDetails<AccordionValueChangeReason>) => emits('valueChange', value, details)"
    @update:value="emits('update:value', $event)"
    @update:model-value="emits('update:modelValue', $event)"
  >
    <AccordionItemPart
      v-for="(item, index) in props.items"
      :key="item.value ?? index"
      v-slot="{ state }: { state: AccordionItemState }"
      v-bind="getItemAttrs(item)"
      :value="item.value ?? String(index)"
      :disabled="item.disabled"
      :class="[item.ui?.item, item.class]"
      @open-change="(open: boolean, details: ChangeDetails<AccordionValueChangeReason>) => onOpenChange(item, open, details)"
      @open-change-complete="(open: boolean) => onOpenChangeComplete(item, open)"
    >
      <AccordionHeader :class="item.ui?.header">
        <AccordionTrigger v-bind="item.trigger" :class="item.ui?.trigger">
          <slot name="leading" v-bind="slotProps(item, index, state)">
            <UIcon v-if="item.icon" :name="item.icon" data-slot="accordion-leading-icon" :class="ui.leadingIcon({ class: [props.ui?.leadingIcon, item.ui?.leadingIcon] })" />
          </slot>

          <span v-if="item.label || !!slots.default" data-slot="accordion-label" :class="ui.label({ class: [props.ui?.label, item.ui?.label] })">
            <slot v-bind="slotProps(item, index, state)">{{ item.label }}</slot>
          </span>

          <slot name="trailing" v-bind="slotProps(item, index, state)">
            <UIcon :name="item.trailingIcon || props.trailingIcon || appConfig.ui.icons.chevronDown" data-slot="accordion-trailing-icon" :class="ui.trailingIcon({ class: [props.ui?.trailingIcon, item.ui?.trailingIcon] })" />
          </slot>
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionPanel v-if="hasPanel(item)" v-bind="item.panel" :class="item.ui?.panel">
        <slot :name="((item.slot || 'panel') as keyof AccordionSlots<T>)" v-bind="slotProps((item as Extract<T, { slot: string; }>), index, state)">
          <div data-slot="accordion-body" :class="ui.body({ class: [props.ui?.body, item.ui?.body] })">
            <slot :name="((item.slot ? `${item.slot}-body`: 'body') as keyof AccordionSlots<T>)" v-bind="slotProps((item as Extract<T, { slot: string; }>), index, state)">
              {{ item.content }}
            </slot>
          </div>
        </slot>
      </AccordionPanel>
    </AccordionItemPart>
  </AccordionRoot>
</template>
