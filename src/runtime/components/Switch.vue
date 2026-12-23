<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { SwitchOptions, SwitchCheckedChangeReason } from '@ui-sdk/vue/switch'
import theme from '../theme/switch'
import type { IconProps } from './Icon.vue'
import type { ButtonHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Switch = ComponentConfig<typeof theme, AppConfig, 'switch'>

export type { SwitchCheckedChangeReason, SwitchState, SwitchThumbState } from '@ui-sdk/vue/switch'

export interface SwitchProps extends Omit<SwitchOptions, 'checked' | 'onCheckedChange'>, /** @vue-ignore */ Omit<ButtonHTMLAttributes, 'type' | 'disabled' | 'name' | 'value' | 'form'> {
  /**
   * The element or component the field around the switch renders as.
   * @defaultValue 'div'
   */
  as?: any
  id?: string
  /** Whether it's on. Can be bound with `v-model`. */
  modelValue?: boolean
  /**
   * @defaultValue 'primary'
   */
  color?: Switch['variants']['color']
  /**
   * @defaultValue 'list'
   */
  variant?: Switch['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Switch['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * Display an icon when the switch is checked.
   * @IconifyIcon
   */
  checkedIcon?: IconProps['name']
  /**
   * Display an icon when the switch is unchecked.
   * @IconifyIcon
   */
  uncheckedIcon?: IconProps['name']
  label?: string
  description?: string
  class?: any
  ui?: Switch['slots']
}

export interface SwitchEmits {
  'update:modelValue': [value: boolean]
  'checkedChange': [value: boolean, details: ChangeDetails<SwitchCheckedChangeReason>]
  'change': [event: Event]
}

export interface SwitchSlots {
  label?(props: { label: string | undefined }): VNode[]
  description?(props: { description: string | undefined }): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Switch as SwitchRoot, SwitchThumb, createSwitchController } from '@ui-sdk/vue/switch'
import { Field, FieldLabel, FieldDescription, useFieldControl } from '@ui-sdk/vue/field'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { getFormControlAttrs } from '../utils/attributes'
import { Primitive } from '../utils/primitive'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { usePartClasses } from '../utils/parts'
import { field } from '@ui-sdk/core/field'
import { switchPrimitive } from '@ui-sdk/core/switch'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<SwitchProps>()
const slots = defineSlots<SwitchSlots>()
const emits = defineEmits<SwitchEmits>()

const props = useComponentProps<SwitchProps>('switch', _props, theme)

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

const overrides = useComponentOverrides((ui: Switch['AppConfig']['ui']) => ui.switch)

const rootProps = useForwardProps(props, ['defaultChecked', 'readOnly', 'required', 'value', 'form', 'debug'])

const { emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, highlight: formFieldHighlight, name, disabled: formFieldDisabled } = useFormField<SwitchProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => false)

// The caller's controller or our own, exposed to change the switch from a template ref
const ownController = createSwitchController()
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
  variant: props.variant,
  highlight: highlight.value,
  required: props.required
}))

// The parts take the classes of their theme slot from here
usePartClasses([switchPrimitive, [field, { root: false }]], () => ui.value, () => props.ui)

function onCheckedChange(value: boolean, details: ChangeDetails<SwitchCheckedChangeReason>) {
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
  /** The controller of the switch: `toggle()`, `getChecked()`, `setChecked(checked)` and `focus()`. */
  controller
})
</script>

<template>
  <component
    :is="ownField ? Field : Primitive"
    data-slot="switch-field"
    v-bind="{ ...(ownField ? { disabled } : { 'as': props.as, 'data-disabled': disabled ? '' : undefined }), ...getFormControlAttrs($attrs, 'root') }"
    :class="ui.field({ class: [props.ui?.field, props.class] })"
  >
    <template v-if="ownField && props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <div data-slot="switch-container" :class="ui.container({ class: props.ui?.container })">
      <SwitchRoot
        :id="props.id ?? outerField.id"
        v-bind="{ ...outerField.attrs, ...rootProps, ...getFormControlAttrs($attrs, 'base') }"
        :checked="model"
        :name="name"
        :disabled="disabled"
        :controller="controller"
        @checked-change="onCheckedChange"
      >
        <SwitchThumb>
          <UIcon v-if="props.checkedIcon" :name="props.checkedIcon" data-slot="switch-icon" :class="ui.icon({ class: props.ui?.icon, checked: true })" />
          <UIcon v-if="props.uncheckedIcon" :name="props.uncheckedIcon" data-slot="switch-icon" :class="ui.icon({ class: props.ui?.icon, unchecked: true })" />
        </SwitchThumb>
      </SwitchRoot>
    </div>

    <div v-if="(props.label || !!slots.label) || (props.description || !!slots.description)" data-slot="switch-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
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
