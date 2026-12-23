<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CheckboxOptions, CheckboxCheckedChangeReason, CheckedState } from '@ui-sdk/vue/checkbox'
import theme from '../theme/checkbox'
import type { IconProps } from './Icon.vue'
import type { ButtonHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Checkbox = ComponentConfig<typeof theme, AppConfig, 'checkbox'>

export type { CheckedState, CheckboxCheckedChangeReason, CheckboxChangeOptions, CheckboxState, CheckboxIndicatorState } from '@ui-sdk/vue/checkbox'

export interface CheckboxProps extends Omit<CheckboxOptions, 'checked' | 'onCheckedChange'>, /** @vue-ignore */ Omit<ButtonHTMLAttributes, 'type' | 'disabled' | 'name' | 'value' | 'form'> {
  /**
   * The element or component the field around the checkbox renders as.
   * @defaultValue 'div'
   */
  as?: any
  id?: string
  /** Whether it's checked, `true`, `false` or `'indeterminate'`. Can be bound with `v-model`. */
  modelValue?: CheckedState
  label?: string
  description?: string
  /**
   * @defaultValue 'primary'
   */
  color?: Checkbox['variants']['color']
  /**
   * @defaultValue 'list'
   */
  variant?: Checkbox['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Checkbox['variants']['size']
  /**
   * Position of the indicator.
   * @defaultValue 'start'
   */
  indicator?: Checkbox['variants']['indicator']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * The icon displayed when checked, or above the label when `indicator` is `hidden`.
   * @defaultValue appConfig.ui.icons.check
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * The icon displayed when the checkbox is indeterminate.
   * @defaultValue appConfig.ui.icons.minus
   * @IconifyIcon
   */
  indeterminateIcon?: IconProps['name']
  class?: any
  ui?: Checkbox['slots']
}

export interface CheckboxEmits {
  'update:modelValue': [value: CheckedState]
  'checkedChange': [value: CheckedState, details: ChangeDetails<CheckboxCheckedChangeReason>]
  'change': [event: Event]
}

export interface CheckboxSlots {
  label?(props: { label: string | undefined }): VNode[]
  description?(props: { description: string | undefined }): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Checkbox as CheckboxRoot, CheckboxIndicator, createCheckboxController } from '@ui-sdk/vue/checkbox'
import { Field, FieldLabel, FieldDescription, useFieldControl } from '@ui-sdk/vue/field'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { getFormControlAttrs } from '../utils/attributes'
import { Primitive } from '../utils/primitive'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { usePartClasses } from '../utils/parts'
import { field } from '@ui-sdk/core/field'
import { checkbox } from '@ui-sdk/core/checkbox'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<CheckboxProps>()
const slots = defineSlots<CheckboxSlots>()
const emits = defineEmits<CheckboxEmits>()

const props = useComponentProps<CheckboxProps>('checkbox', _props, theme)

// Inside a UField and without a label or a description of its own, the UField labels and describes it
const fieldControl = useFieldControl()
const ownField = computed(() => !fieldControl || !!(props.label || slots.label || props.description || slots.description))

// With a label of its own inside a UField, the control keeps the UField's id, description, error and invalid state
const outerField = computed<{ id?: string, attrs: Record<string, any> }>(() => {
  if (!fieldControl || !ownField.value) {
    return { attrs: {} }
  }

  const { id, 'aria-describedby': describedBy, 'aria-invalid': invalid } = fieldControl.props({}) as Record<string, any>
  return { id, attrs: { 'aria-describedby': describedBy, 'aria-invalid': invalid } }
})

const appConfig = useThemeConfig() as Checkbox['AppConfig']
const overrides = useComponentOverrides((ui: Checkbox['AppConfig']['ui']) => ui.checkbox)

const rootProps = useForwardProps(props, ['defaultChecked', 'readOnly', 'required', 'value', 'form', 'parent', 'debug'])

const { emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, highlight: formFieldHighlight, name, disabled: formFieldDisabled } = useFormField<CheckboxProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => false)

// The caller's controller or our own, exposed to change the checkbox from a template ref
const ownController = createCheckboxController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// When the indicator is hidden the checked icon is never visible, so `icon` renders above the
// label instead. No `appConfig` fallback here, an unset `icon` must render nothing.
const labelIcon = computed(() => props.indicator === 'hidden' ? props.icon : undefined)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: size.value,
  color: color.value,
  variant: props.variant,
  indicator: props.indicator,
  highlight: highlight.value,
  required: props.required
}))

// The parts take the classes of their theme slot from here
usePartClasses([checkbox, [field, { root: false }]], () => ui.value, () => props.ui)

function onCheckedChange(value: CheckedState, details: ChangeDetails<CheckboxCheckedChangeReason>) {
  emits('checkedChange', value, details)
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
  /** The controller of the checkbox: `toggle()`, `getChecked()`, `setChecked(checked)` and `focus()`. */
  controller
})
</script>

<template>
  <component
    :is="ownField ? Field : Primitive"
    data-slot="checkbox-field"
    v-bind="{ ...(ownField ? { disabled } : { 'as': props.as, 'data-disabled': disabled ? '' : undefined }), ...getFormControlAttrs($attrs, 'root') }"
    :class="ui.field({ class: [props.ui?.field, props.class] })"
  >
    <template v-if="ownField && props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <div data-slot="checkbox-container" :class="ui.container({ class: props.ui?.container })">
      <CheckboxRoot
        :id="props.id ?? outerField.id"
        v-bind="{ ...outerField.attrs, ...rootProps, ...getFormControlAttrs($attrs, 'base') }"
        :checked="model"
        :name="name"
        :disabled="disabled"
        :controller="controller"
        @checked-change="onCheckedChange"
      >
        <CheckboxIndicator v-if="props.indicator !== 'hidden'" v-slot="{ state }">
          <UIcon v-if="state.indeterminate" :name="props.indeterminateIcon || appConfig.ui.icons.minus" data-slot="checkbox-icon" :class="ui.icon({ class: props.ui?.icon })" />
          <UIcon v-else :name="props.icon || appConfig.ui.icons.check" data-slot="checkbox-icon" :class="ui.icon({ class: props.ui?.icon })" />
        </CheckboxIndicator>
      </CheckboxRoot>
    </div>

    <div v-if="labelIcon || (props.label || !!slots.label) || (props.description || !!slots.description)" data-slot="checkbox-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
      <UIcon v-if="labelIcon" :name="labelIcon" data-slot="checkbox-icon" :class="ui.icon({ class: props.ui?.icon })" />
      <FieldLabel v-if="props.label || !!slots.label">
        <slot name="label" :label="props.label">
          {{ props.label }}
        </slot>
      </FieldLabel>
      <FieldDescription v-if="props.description || !!slots.description">
        <slot name="description" :description="props.description">
          {{ props.description }}
        </slot>
      </FieldDescription>
    </div>
  </component>
</template>
