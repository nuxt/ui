<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { ToggleGroupOptions, ToggleGroupValueChangeReason } from '@ui-sdk/vue/toggle'
import theme from '../theme/toggle-group'
import type { ButtonProps, ButtonSlots } from './Button.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'
import type { AriaDataAttributes, LooseItem } from '../types/utils'

type ToggleGroup = ComponentConfig<typeof theme, AppConfig, 'toggleGroup'>

export type { ToggleGroupValueChangeReason, ToggleGroupChangeOptions, ToggleGroupOrientation, ToggleGroupState } from '@ui-sdk/vue/toggle'

interface ToggleGroupItemBase extends Omit<ButtonProps, Exclude<LinkPropsKeys, 'activeClass' | 'inactiveClass'> | 'type' | 'loadingAuto' | 'focusableWhenDisabled' | 'debug'>, AriaDataAttributes {
  /** What the group's value holds while this toggle is pressed. Always a string, defaults to the index as a string. */
  'value'?: string
  /** Names a toggle that shows only an icon, for screen readers. */
  'aria-label'?: string
}

/**
 * A toggle of the group: the props of a Button, and its `value`.
 * It takes the custom fields `TMeta` adds, like `ToggleGroupItem<{ shortcut: string }>`. They reach the slots typed, not the element.
 */
export type ToggleGroupItem<TMeta extends object = {}> = ToggleGroupItemBase & TMeta

export interface ToggleGroupProps<T extends LooseItem<ToggleGroupItem> = ToggleGroupItem> extends Omit<ToggleGroupOptions, 'value' | 'defaultValue' | 'onValueChange'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  id?: string
  items?: T[]
  /** The pressed toggles' values, in the order of the items. Can be bound with `v-model`. */
  modelValue?: string[]
  /** The toggles pressed at first, when uncontrolled. */
  defaultValue?: string[]
  /**
   * The color of the items.
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color']
  /**
   * The variant of the items.
   * @defaultValue 'ghost'
   */
  variant?: ButtonProps['variant']
  /**
   * The color of the pressed items.
   * @defaultValue 'primary'
   */
  activeColor?: ButtonProps['color']
  /**
   * The variant of the pressed items.
   * @defaultValue 'soft'
   */
  activeVariant?: ButtonProps['variant']
  size?: ButtonProps['size']
  /** Attach the items together, like in a ButtonGroup. */
  attached?: boolean
  class?: any
  ui?: ToggleGroup['slots']
}

export interface ToggleGroupEmits {
  'update:modelValue': [value: string[]]
  'valueChange': [value: string[], details: ChangeDetails<ToggleGroupValueChangeReason>]
  'change': [event: Event]
}

type SlotProps<T extends LooseItem<ToggleGroupItem>> = (props: { item: T & { value: string }, index: number, pressed: boolean, ui: Parameters<NonNullable<ButtonSlots['default']>>[0]['ui'] }) => VNode[]

export interface ToggleGroupSlots<T extends LooseItem<ToggleGroupItem> = ToggleGroupItem> {
  leading?: SlotProps<T>
  default?: SlotProps<T>
  trailing?: SlotProps<T>
}
</script>

<script setup lang="ts" generic="T extends LooseItem<ToggleGroupItem>">
import { computed, mergeProps, provide, useId } from 'vue'
import { ToggleGroup as ToggleGroupRoot, Toggle, createToggleGroupController } from '@ui-sdk/vue/toggle'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { buttonGroupInjectionKey, useButtonGroup } from '../composables/useButtonGroup'
import { useFormField } from '../composables/useFormField'
import { getItemButtonProps } from '../utils/button'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { useToggleGroupParts } from '../parts/toggle'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ToggleGroupProps<T>>(), {
  variant: 'ghost',
  activeColor: 'primary',
  activeVariant: 'soft',
  orientation: 'horizontal'
})
const emits = defineEmits<ToggleGroupEmits>()
const slots = defineSlots<ToggleGroupSlots<T>>()

const props = useComponentProps<ToggleGroupProps<T>>('toggleGroup', _props, theme)

const overrides = useComponentOverrides((ui: ToggleGroup['AppConfig']['ui']) => ui.toggleGroup)

const rootProps = useForwardProps(props, ['multiple', 'deselectable', 'orientation', 'loop', 'debug'])

const { size: formFieldSize, color: formFieldColor, disabled: formFieldDisabled, emitFormChange, emitFormInput } = useFormField<ToggleGroupProps<T>>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => [])
const groupId = _props.id ?? useId()
const { size: buttonGroupSize } = useButtonGroup<ToggleGroupProps<T>>(_props)

// The caller's controller or our own, exposed to press toggles from a template ref
const ownController = createToggleGroupController()
const controller = computed(() => props.controller ?? ownController)

// The `neutral` default lives here rather than in `withDefaults`, so `useFormField` doesn't return it over `<UTheme :props>`
// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color ?? 'neutral')
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  buttonGroup: props.attached ? props.orientation : undefined
}))

// The parts take the classes of their theme slot from here
useToggleGroupParts(ui, () => props.ui)

// The theme rounds attached items itself, so a wrapping ButtonGroup must not reach the item buttons
provide(buttonGroupInjectionKey, computed(() => ({
  size: undefined,
  orientation: undefined
})))

const normalizedItems = computed(() => (props.items ?? []).map((item, index) => ({ ...item, value: item.value ?? String(index) }) as T & { value: string }))

function getButtonProps(item: T & { value: string }): Record<string, unknown> {
  return {
    color: color.value,
    variant: props.variant,
    activeColor: props.activeColor,
    activeVariant: props.activeVariant,
    size: size.value,
    ...getItemButtonProps(item as Record<string, any>, ['type', 'disabled', 'class'])
  }
}

function onValueChange(value: string[], details: ChangeDetails<ToggleGroupValueChangeReason>) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  emitFormChange()
  emitFormInput()
}

defineExpose({
  /** The controller of the group: `getValue()`, `setValue(value)`, `isPressed(value)`, `toggle(value)` and `focus(value?)`. */
  controller
})
</script>

<template>
  <ToggleGroupRoot
    v-bind="{ ...rootProps, ...$attrs, id: groupId }"
    :value="model"
    :default-value="props.defaultValue"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
  >
    <template v-if="props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <Toggle
      v-for="(item, index) in normalizedItems"
      :key="item.value"
      :value="item.value"
      :disabled="item.disabled"
      :class="item.class"
    >
      <template #render="{ props: part, state }">
        <UButton v-bind="mergeProps(getButtonProps(item), part)" :active="state.pressed">
          <template v-if="!!slots.leading" #leading="{ ui: buttonUi }">
            <slot name="leading" :item="item" :index="index" :pressed="state.pressed" :ui="buttonUi" />
          </template>
          <template v-if="!!slots.default" #default="{ ui: buttonUi }">
            <slot :item="item" :index="index" :pressed="state.pressed" :ui="buttonUi" />
          </template>
          <template v-if="!!slots.trailing" #trailing="{ ui: buttonUi }">
            <slot name="trailing" :item="item" :index="index" :pressed="state.pressed" :ui="buttonUi" />
          </template>
        </UButton>
      </template>
    </Toggle>
  </ToggleGroupRoot>
</template>
