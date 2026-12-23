<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { TimeInputOptions, TimeInputState, TimeInputValueChangeReason } from '@ui-sdk/vue/time-input'
import theme from '../theme/time-input'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { ComponentConfig } from '../types/tv'

type TimeInput = ComponentConfig<typeof theme, AppConfig, 'timeInput'>

export type { TimeInputValueChangeReason, TimeInputChangeOptions, TimeInputGranularity, TimeInputState, TimeInputSegmentState, TimeInputSegmentData, TimeInputSegmentType } from '@ui-sdk/vue/time-input'

export interface TimeInputProps extends Omit<TimeInputOptions, 'value' | 'defaultValue' | 'onValueChange'>, UseComponentIconsProps {
  id?: string
  /**
   * @defaultValue 'primary'
   */
  color?: TimeInput['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: TimeInput['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: TimeInput['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  /** The value at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: string | null
  /** The value: a time of day like `'14:30'`, with seconds `'14:30:15'`, or `null` while empty or partly typed. Can be bound with `v-model`. */
  modelValue?: string | null
  class?: any
  ui?: TimeInput['slots']
}

export interface TimeInputEmits {
  'update:modelValue': [value: string | null]
  'valueChange': [value: string | null, details: ChangeDetails<TimeInputValueChangeReason>]
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

export interface TimeInputSlots {
  leading?(props: { ui: TimeInput['ui'] }): VNode[]
  default?(props: { ui: TimeInput['ui'], state: TimeInputState }): VNode[]
  trailing?(props: { ui: TimeInput['ui'] }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, onMounted, onScopeDispose } from 'vue'
import { TimeInput as TimeInputRoot, TimeInputSegment, createTimeInputController } from '@ui-sdk/vue/time-input'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { getAvatarSize } from '../utils/size'
import { useTimeInputParts } from '../parts/time-input'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TimeInputProps>(), {
  autofocusDelay: 0
})
const emits = defineEmits<TimeInputEmits>()
const slots = defineSlots<TimeInputSlots>()

const props = useComponentProps<TimeInputProps>('timeInput', _props, theme)

const { code } = useLocale()
const overrides = useComponentOverrides((ui: TimeInput['AppConfig']['ui']) => ui.timeInput)

const rootProps = useForwardProps(props, ['granularity', 'hourCycle', 'min', 'max', 'readOnly', 'required', 'form', 'debug'])
const { emitFormBlur, emitFormFocus, emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<TimeInputProps>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => null)

const { orientation, size: buttonGroupSize } = useButtonGroup<TimeInputProps>(_props)
const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props)

// The caller's controller or our own, exposed to set or focus the input from a template ref
const ownController = createTimeInputController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const avatarSize = computed(() => getAvatarSize(size.value))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  highlight: highlight.value,
  loading: props.loading,
  leading: isLeading.value || !!props.avatar || !!slots.leading,
  trailing: isTrailing.value || !!slots.trailing,
  buttonGroup: orientation.value
}))

// The parts take the classes of their theme slot from here
useTimeInputParts(ui, () => props.ui)

function onValueChange(value: string | null, details: ChangeDetails<TimeInputValueChangeReason>) {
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

// Focus moves between the segments inside the box, so only entering or leaving it counts
function onFocusOut(event: FocusEvent) {
  if (event.relatedTarget && (event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) {
    return
  }

  emits('blur', event)
  emitFormBlur()
}

function onFocusIn(event: FocusEvent) {
  if (event.relatedTarget && (event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) {
    return
  }

  emits('focus', event)
  emitFormFocus()
}

let autofocusTimeoutId: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  autofocusTimeoutId = setTimeout(() => {
    if (props.autofocus) {
      controller.value.focus()
    }
  }, props.autofocusDelay)
})

onScopeDispose(() => clearTimeout(autofocusTimeoutId))

defineExpose({
  /** The controller of the input: `getValue()`, `setValue(value)`, `clear()` and `focus(segment?)`. */
  controller
})
</script>

<template>
  <TimeInputRoot
    :id="props.id"
    v-slot="{ state }"
    v-bind="{ ...rootProps, ...$attrs }"
    :value="model"
    :default-value="props.defaultValue"
    :locale="props.locale ?? code"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @focusout="onFocusOut"
    @focusin="onFocusIn"
  >
    <TimeInputSegment
      v-for="segment in state.segments"
      :key="segment.key"
      :segment="segment"
    />

    <slot :ui="ui" :state="state" />

    <span v-if="isLeading || !!props.avatar || !!slots.leading" data-slot="time-input-leading" :class="ui.leading({ class: props.ui?.leading })">
      <slot name="leading" :ui="ui">
        <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="time-input-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
        <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="time-input-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
      </slot>
    </span>

    <span v-if="isTrailing || !!slots.trailing" data-slot="time-input-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
      <slot name="trailing" :ui="ui">
        <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="time-input-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
      </slot>
    </span>
  </TimeInputRoot>
</template>
