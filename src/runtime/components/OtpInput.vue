<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, CommitDetails } from '@ui-sdk/core'
import type { OTPInputOptions, OTPInputValueChangeReason } from '@ui-sdk/vue/otp-input'
import theme from '../theme/otp-input'
import type { ComponentConfig } from '../types/tv'

type OtpInput = ComponentConfig<typeof theme, AppConfig, 'otpInput'>

export type { OTPInputValueChangeReason, OTPInputChangeOptions, OTPInputPattern, OTPInputSlotData, OTPInputState, OTPInputSlotState } from '@ui-sdk/vue/otp-input'

export interface OtpInputProps extends Omit<OTPInputOptions, 'value' | 'defaultValue' | 'onValueChange' | 'onValueCommit'> {
  id?: string
  /**
   * @defaultValue 'primary'
   */
  color?: OtpInput['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: OtpInput['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: OtpInput['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /** The character an empty slot shows. */
  placeholder?: string
  /** Show a dot in place of each character, like a password. */
  mask?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  /**
   * Group the slots by inserting a separator between them.
   * Pass a number to insert one after every Nth slot, or an array of positions to insert after specific slots.
   * @example 3 // after every 3rd slot → [X][X][X] • [X][X][X]
   * @example [3, 4] // after the 3rd and 4th slots → [X][X][X] • [X] • [X]
   */
  separator?: number | number[]
  /** The code at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: string
  /** The code. Can be bound with `v-model`. */
  modelValue?: string
  class?: any
  ui?: OtpInput['slots']
}

export interface OtpInputEmits {
  'update:modelValue': [value: string]
  'valueChange': [value: string, details: ChangeDetails<OTPInputValueChangeReason>]
  'valueCommit': [value: string, details: CommitDetails<OTPInputValueChangeReason>]
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

export interface OtpInputSlots {
  separator?(props: { index: number }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, onMounted, onScopeDispose, useTemplateRef, toRef } from 'vue'
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot, createOTPInputController } from '@ui-sdk/vue/otp-input'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useFormField } from '../composables/useFormField'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { useOtpInputParts } from '../parts/otp-input'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<OtpInputProps>(), {
  maxLength: 6,
  autofocusDelay: 0
})
const emits = defineEmits<OtpInputEmits>()
defineSlots<OtpInputSlots>()

const props = useComponentProps<OtpInputProps>('otpInput', _props, theme)

const overrides = useComponentOverrides((ui: OtpInput['AppConfig']['ui']) => ui.otpInput)

const rootProps = useForwardProps(props, ['maxLength', 'pattern', 'inputMode', 'textAlign', 'autoComplete', 'readOnly', 'required', 'form', 'debug'])

const { emitFormInput, emitFormFocus, emitFormChange, emitFormBlur, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<OtpInputProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => '')

// The caller's controller or our own, exposed to fill, clear and focus the code from a template ref
const ownController = createOTPInputController()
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
  color: color.value,
  variant: props.variant,
  size: size.value,
  highlight: highlight.value
}))

// The parts take the classes of their theme slot from here
useOtpInputParts(ui, () => props.ui)

// The slots, in groups split after each position the separator asks for
const groups = computed(() => {
  const length = props.maxLength ?? 6
  const cuts = new Set<number>()

  if (Array.isArray(props.separator)) {
    props.separator.forEach(position => cuts.add(position))
  } else if (Number.isInteger(props.separator) && props.separator! > 0) {
    for (let position = props.separator!; position < length; position += props.separator!) {
      cuts.add(position)
    }
  }

  const groups: number[][] = [[]]
  for (let index = 0; index < length; index++) {
    if (index > 0 && cuts.has(index)) {
      groups.push([])
    }
    groups.at(-1)!.push(index)
  }
  return groups
})

function onValueChange(value: string, details: ChangeDetails<OTPInputValueChangeReason>) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', value)
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormInput()
  }
  // A value set from code, by an agent for one, is committed: no blur or Enter follows
  if (details.reason === 'imperative') {
    emitFormChange()
  }
}

// The code is committed once every slot is filled
function onValueCommit(value: string, details: CommitDetails<OTPInputValueChangeReason>) {
  emits('valueCommit', value, details)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  emitFormChange()
}

function onFocus(event: FocusEvent) {
  emits('focus', event)
  emitFormFocus()
}

function onBlur(event: FocusEvent) {
  emits('blur', event)
  emitFormBlur()
}

const rootRef = useTemplateRef<{ $el: HTMLElement }>('rootRef')

function autoFocus() {
  if (props.autofocus) {
    controller.value.focus()
  }
}

let autofocusTimeoutId: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  autofocusTimeoutId = setTimeout(() => {
    autoFocus()
  }, props.autofocusDelay)
})

onScopeDispose(() => clearTimeout(autofocusTimeoutId))

defineExpose({
  /** The one native input that holds the code. */
  inputRef: toRef(() => rootRef.value?.$el?.querySelector<HTMLInputElement>(':scope > input') ?? undefined),
  /** The controller of the input: `getValue()`, `setValue(value)`, `clear()` and `focus()`. */
  controller
})
</script>

<template>
  <OTPInput
    v-bind="{ ...rootProps, ...$attrs }"
    :id="props.id"
    ref="rootRef"
    :value="model"
    :default-value="props.defaultValue"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @value-commit="onValueCommit"
    @focusin="onFocus"
    @focusout="onBlur"
  >
    <template v-for="(group, index) in groups" :key="group[0]">
      <OTPInputSeparator v-if="index > 0">
        <slot name="separator" :index="group[0]! - 1">
          •
        </slot>
      </OTPInputSeparator>

      <OTPInputGroup>
        <OTPInputSlot
          v-for="slot in group"
          :key="slot"
          v-slot="{ state }"
          :index="slot"
        >
          {{ state.char !== null ? (props.mask ? '•' : state.char) : (state.hasFakeCaret ? '' : props.placeholder) }}
        </OTPInputSlot>
      </OTPInputGroup>
    </template>
  </OTPInput>
</template>
