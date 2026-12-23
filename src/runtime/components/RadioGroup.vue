<script lang="ts">
import type { VNode } from 'vue'
import type { AriaDataAttributes, LooseItem } from '../types/utils'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { RadioGroupOptions, RadioGroupValueChangeReason } from '@ui-sdk/vue/radio'
import theme from '../theme/radio-group'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'

type RadioGroup = ComponentConfig<typeof theme, AppConfig, 'radioGroup'>

export type { RadioGroupValueChangeReason, RadioGroupChangeOptions, RadioGroupState, RadioState, RadioIndicatorState } from '@ui-sdk/vue/radio'

interface RadioGroupItemBase extends AriaDataAttributes {
  label?: string
  description?: string
  disabled?: boolean
  /** What the group's value becomes when this item is checked. Always a string, defaults to the index as a string. */
  value?: string
  /**
   * The icon displayed above the label when `indicator` is `hidden`.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  class?: any
  ui?: Partial<Pick<RadioGroup['slots'], 'item' | 'container' | 'radio' | 'indicator' | 'wrapper' | 'label' | 'icon' | 'description'>>
}

/**
 * A radio of the group, or its label as a string, which is also its value.
 * An object item takes the custom fields `TMeta` adds, like `RadioGroupItem<{ price: string }>`. They reach the slots typed.
 */
export type RadioGroupItem<TMeta extends object = {}> = LooseItem<string | (RadioGroupItemBase & TMeta)>

export interface RadioGroupProps<T extends RadioGroupItem = RadioGroupItem> extends Omit<RadioGroupOptions, 'value' | 'defaultValue' | 'onValueChange'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  legend?: string
  items?: T[]
  /** The checked item's value. Can be bound with `v-model`. `null` checks nothing. */
  modelValue?: string | null
  /** The item checked at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: string | null
  /**
   * @defaultValue 'md'
   */
  size?: RadioGroup['variants']['size']
  /**
   * @defaultValue 'list'
   */
  variant?: RadioGroup['variants']['variant']
  /**
   * @defaultValue 'primary'
   */
  color?: RadioGroup['variants']['color']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * The orientation the radio buttons are laid out. Arrow keys move along both axes either way.
   * @defaultValue 'vertical'
   */
  orientation?: RadioGroup['variants']['orientation']
  /**
   * Position of the indicator.
   * @defaultValue 'start'
   */
  indicator?: RadioGroup['variants']['indicator']
  class?: any
  ui?: RadioGroup['slots']
}

export interface RadioGroupEmits {
  'update:modelValue': [value: string | null]
  'valueChange': [value: string | null, details: ChangeDetails<RadioGroupValueChangeReason>]
  'change': [event: Event]
}

type SlotProps<T extends RadioGroupItem> = (props: { item: Exclude<T, string> & { value: string }, modelValue: string | null | undefined }) => VNode[]

export interface RadioGroupSlots<T extends RadioGroupItem = RadioGroupItem> {
  legend?(props?: {}): VNode[]
  label?: SlotProps<T>
  description?: SlotProps<T>
}
</script>

<script setup lang="ts" generic="T extends RadioGroupItem">
import { computed, useId } from 'vue'
import { RadioGroup as RadioGroupRoot, Radio, RadioIndicator, createRadioGroupController } from '@ui-sdk/vue/radio'
import { Field, FieldLabel, FieldDescription } from '@ui-sdk/vue/field'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { useModelValue } from '../utils/field'
import { getItemAttrs } from '../utils/attributes'
import { tv } from '../utils/tv'
import { usePartClasses } from '../utils/parts'
import { field } from '@ui-sdk/core/field'
import { radioGroup } from '@ui-sdk/core/radio'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<RadioGroupProps<T>>(), {
  orientation: 'vertical'
})
const emits = defineEmits<RadioGroupEmits>()
const slots = defineSlots<RadioGroupSlots<T>>()

const props = useComponentProps<RadioGroupProps<T>>('radioGroup', _props, theme)

const overrides = useComponentOverrides((ui: RadioGroup['AppConfig']['ui']) => ui.radioGroup)

const rootProps = useForwardProps(props, ['readOnly', 'required', 'form', 'loop', 'debug'])

const { emitFormChange, emitFormInput, color: formFieldColor, name, size: formFieldSize, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<RadioGroupProps<T>>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => null)

const legendId = useId()

// The caller's controller or our own, exposed to check a radio from a template ref
const ownController = createRadioGroupController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: size.value,
  color: color.value,
  highlight: highlight.value,
  required: props.required,
  orientation: props.orientation,
  variant: props.variant,
  indicator: props.indicator
}))

// The parts take the classes of their theme slot from here, each item's own `ui` on top
usePartClasses([[radioGroup, { group: false, root: 'radio', input: false }], [field, { root: 'item', error: false, control: false }]], () => ui.value, () => props.ui)

const normalizedItems = computed(() => (props.items ?? []).map((item, index) => {
  if (typeof item === 'string') {
    return { value: item, label: item } as Exclude<T, string> & { value: string }
  }
  return { ...(item as RadioGroupItemBase), value: item.value ?? String(index) } as Exclude<T, string> & { value: string }
}))

// With the indicator hidden the icon has no box to sit in, so it renders above the label instead
function labelIcon(item: { icon?: string }) {
  return props.indicator === 'hidden' ? item.icon : undefined
}

// The group is named by its legend, or by the label of the `UField` around it
const ariaLabelledby = computed(() => (props.legend || !!slots.legend) ? legendId : undefined)

function onValueChange(value: string | null, details: ChangeDetails<RadioGroupValueChangeReason>) {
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
  /** The controller of the group: `getValue()`, `setValue(value)` and `focus()`. */
  controller
})
</script>

<template>
  <RadioGroupRoot
    v-bind="{ 'aria-labelledby': ($attrs['aria-label'] ? undefined : ariaLabelledby), 'aria-orientation': props.orientation, ...rootProps, ...$attrs }"
    :value="model"
    :default-value="props.defaultValue"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @value-change="onValueChange"
  >
    <template v-if="props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <fieldset data-slot="radio-group-fieldset" :class="ui.fieldset({ class: props.ui?.fieldset })">
      <legend v-if="props.legend || !!slots.legend" :id="legendId" data-slot="radio-group-legend" :class="ui.legend({ class: props.ui?.legend })">
        <slot name="legend">
          {{ props.legend }}
        </slot>
      </legend>

      <Field
        v-for="item in normalizedItems"
        :key="item.value"
        v-bind="getItemAttrs(item, 'data')"
        :disabled="item.disabled || disabled"
        :class="[item.ui?.item, item.class]"
      >
        <div data-slot="radio-group-container" :class="ui.container({ class: [props.ui?.container, item.ui?.container] })">
          <Radio
            v-bind="getItemAttrs(item, 'aria')"
            :value="item.value"
            :disabled="item.disabled || disabled"
            :class="item.ui?.radio"
          >
            <RadioIndicator :class="item.ui?.indicator" />
          </Radio>
        </div>

        <div v-if="labelIcon(item) || (item.label || !!slots.label) || (item.description || !!slots.description)" data-slot="radio-group-wrapper" :class="ui.wrapper({ class: [props.ui?.wrapper, item.ui?.wrapper] })">
          <UIcon v-if="labelIcon(item)" :name="labelIcon(item)!" data-slot="radio-group-icon" :class="ui.icon({ class: [props.ui?.icon, item.ui?.icon] })" />
          <FieldLabel v-if="item.label || !!slots.label" :class="item.ui?.label">
            <slot name="label" :item="item" :model-value="props.modelValue">
              {{ item.label }}
            </slot>
          </FieldLabel>
          <FieldDescription v-if="item.description || !!slots.description" :class="item.ui?.description">
            <slot name="description" :item="item" :model-value="props.modelValue">
              {{ item.description }}
            </slot>
          </FieldDescription>
        </div>
      </Field>
    </fieldset>
  </RadioGroupRoot>
</template>
