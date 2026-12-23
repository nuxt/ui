<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { SegmentedControlOptions, SegmentedControlIndicatorProps, SegmentedControlItemState, SegmentedControlValueChangeReason } from '@ui-sdk/vue/segmented-control'
import theme from '../theme/segmented-control'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'
import type { AriaDataAttributes, LooseItem } from '../types/utils'

type SegmentedControl = ComponentConfig<typeof theme, AppConfig, 'segmentedControl'>

export type { SegmentedControlValueChangeReason, SegmentedControlChangeOptions, SegmentedControlDirection, SegmentedControlOrientation, SegmentedControlState, SegmentedControlIndicatorState, SegmentedControlItemState, SegmentedControlIndicatorProps } from '@ui-sdk/vue/segmented-control'

interface SegmentedControlItemBase extends AriaDataAttributes {
  'label'?: string
  /**
   * @IconifyIcon
   */
  'icon'?: IconProps['name']
  /** What the value becomes when this item is checked. Always a string, defaults to the index as a string. */
  'value'?: string
  /** Skips the item: arrow keys pass it and it can't be focused or checked. */
  'disabled'?: boolean
  /** Names an item that shows only an icon, for screen readers. */
  'aria-label'?: string
  'class'?: any
  'ui'?: Partial<Pick<SegmentedControl['slots'], 'item' | 'icon' | 'label'>>
}

/**
 * An item of the control, or its label as a string, which is also its value.
 * An object item takes the custom fields `TMeta` adds, like `SegmentedControlItem<{ count: number }>`. They reach the slots typed.
 */
export type SegmentedControlItem<TMeta extends object = {}> = LooseItem<string | (SegmentedControlItemBase & TMeta)>

export interface SegmentedControlProps<T extends SegmentedControlItem = SegmentedControlItem> extends Omit<SegmentedControlOptions, 'value' | 'defaultValue' | 'onValueChange' | 'orientation'> {
  items?: T[]
  /** The checked item's value. Can be bound with `v-model`. `null` checks nothing. */
  modelValue?: string | null
  /** The item checked at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: string | null
  /**
   * @defaultValue 'primary'
   */
  color?: SegmentedControl['variants']['color']
  /**
   * @defaultValue 'md'
   */
  size?: SegmentedControl['variants']['size']
  /**
   * The orientation the items are laid out. Arrow keys move along both axes either way.
   * @defaultValue 'horizontal'
   */
  orientation?: SegmentedControl['variants']['orientation']
  /** Render the items with equal padding on all sides. */
  square?: boolean
  /** The marker of the checked item. With `followHover` it follows the item under the pointer. */
  indicator?: SegmentedControlIndicatorProps
  class?: any
  ui?: SegmentedControl['slots']
}

export interface SegmentedControlEmits {
  'update:modelValue': [value: string | null]
  'valueChange': [value: string | null, details: ChangeDetails<SegmentedControlValueChangeReason>]
  'change': [event: Event]
}

type NormalizedItem<T extends SegmentedControlItem> = Exclude<T, string> & { value: string }

type SlotProps<T extends SegmentedControlItem> = (props: { item: NormalizedItem<T>, index: number, ui: SegmentedControl['ui'] } & SegmentedControlItemState) => VNode[]

export interface SegmentedControlSlots<T extends SegmentedControlItem = SegmentedControlItem> {
  leading?: SlotProps<T>
  default?(props: { item: NormalizedItem<T>, index: number } & SegmentedControlItemState): VNode[]
  trailing?: SlotProps<T>
}
</script>

<script setup lang="ts" generic="T extends SegmentedControlItem">
import { computed } from 'vue'
import { SegmentedControl as SegmentedControlRoot, SegmentedControlIndicator, SegmentedControlItem as Item, createSegmentedControlController } from '@ui-sdk/vue/segmented-control'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { getItemAttrs } from '../utils/attributes'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { useSegmentedControlParts } from '../parts/segmented-control'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SegmentedControlProps<T>>(), {
  orientation: 'horizontal'
})
const emits = defineEmits<SegmentedControlEmits>()
const slots = defineSlots<SegmentedControlSlots<T>>()

const props = useComponentProps<SegmentedControlProps<T>>('segmentedControl', _props, theme)

const overrides = useComponentOverrides((ui: SegmentedControl['AppConfig']['ui']) => ui.segmentedControl)

const rootProps = useForwardProps(props, ['defaultValue', 'orientation', 'readOnly', 'required', 'form', 'loop', 'debug'])

const { emitFormChange, emitFormInput, color: formFieldColor, name, size: formFieldSize, disabled: formFieldDisabled } = useFormField<SegmentedControlProps<T>>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => null)

// The caller's controller or our own, exposed to check an item from a template ref
// Read through a computed, like Tree's, so a controller passed later or swapped takes over
const ownController = createSegmentedControlController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  size: size.value,
  orientation: props.orientation,
  square: props.square
}))

// The parts take the classes of their theme slot from here
useSegmentedControlParts(ui, () => props.ui)

const normalizedItems = computed(() => (props.items ?? []).map((item, index) => {
  if (typeof item === 'string') {
    return { value: item, label: item } as NormalizedItem<T>
  }
  return { ...(item as SegmentedControlItemBase), value: item.value ?? String(index) } as NormalizedItem<T>
}))

// The state of a part reads its fields lazily, so `v-bind` would spread nothing: the slots get them copied
function itemState(state: SegmentedControlItemState): SegmentedControlItemState {
  const { checked, disabled, readOnly, required } = state
  return { checked, disabled, readOnly, required }
}

function onValueChange(value: string | null, details: ChangeDetails<SegmentedControlValueChangeReason>) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormChange()
    emitFormInput()
  }
}

defineExpose({
  /** The controller of the control: `getValue()`, `setValue(value)` and `focus()`. */
  controller
})
</script>

<template>
  <SegmentedControlRoot
    v-bind="{ ...rootProps, ...$attrs }"
    :value="model"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
  >
    <SegmentedControlIndicator v-bind="props.indicator" />

    <Item
      v-for="(item, index) in normalizedItems"
      :key="item.value"
      v-slot="{ state }"
      v-bind="getItemAttrs(item)"
      :value="item.value"
      :disabled="item.disabled"
      :class="[item.ui?.item, item.class]"
    >
      <slot name="leading" :item="item" :index="index" v-bind="itemState(state)" :ui="ui">
        <UIcon v-if="item.icon" :name="item.icon" data-slot="segmented-control-icon" :class="ui.icon({ class: [props.ui?.icon, item.ui?.icon] })" />
      </slot>

      <span v-if="item.label || !!slots.default" data-slot="segmented-control-label" :class="ui.label({ class: [props.ui?.label, item.ui?.label] })">
        <slot :item="item" :index="index" v-bind="itemState(state)">{{ item.label }}</slot>
      </span>

      <slot name="trailing" :item="item" :index="index" v-bind="itemState(state)" :ui="ui" />
    </Item>
  </SegmentedControlRoot>
</template>
