<script lang="ts">
import type { PropType, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, CommitDetails } from '@ui-sdk/core'
import type { NumberInputOptions, NumberInputState, NumberInputValueChangeReason } from '@ui-sdk/vue/number-input'
import theme from '../theme/number-input'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { InputHTMLAttributes } from '../types/html'
import type { ModelModifiers } from '../types/input'
import type { ComponentConfig } from '../types/tv'

type NumberInput = ComponentConfig<typeof theme, AppConfig, 'numberInput'>

export type { NumberInputValueChangeReason, NumberInputChangeOptions, NumberInputState, NumberInputButtonState } from '@ui-sdk/vue/number-input'

type NumberInputValue = number | null

type ApplyModifiers<T extends NumberInputValue, Mod extends Pick<ModelModifiers, 'optional'>>
  = | T
    | (Mod extends { optional: true } ? undefined : never)

export interface NumberInputProps<T extends NumberInputValue = NumberInputValue, Mod extends Pick<ModelModifiers, 'optional'> = Pick<ModelModifiers, 'optional'>> extends Omit<NumberInputOptions, 'value' | 'defaultValue' | 'onValueChange' | 'onValueCommit'>, /** @vue-ignore */ Omit<InputHTMLAttributes, 'disabled' | 'min' | 'max' | 'readonly' | 'required' | 'step' | 'name' | 'form' | 'placeholder' | 'type' | 'autofocus' | 'maxlength' | 'minlength' | 'pattern' | 'size'> {
  id?: string
  /** The placeholder text when the input is empty. */
  placeholder?: string
  color?: NumberInput['variants']['color']
  variant?: NumberInput['variants']['variant']
  size?: NumberInput['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * The orientation of the input number.
   * @defaultValue 'horizontal'
   */
  orientation?: NumberInput['variants']['orientation']
  /**
   * Configure the increment button. The `size` is inherited.
   * @defaultValue { color: 'neutral', variant: 'ghost' }
   */
  increment?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed to increment the value.
   * @defaultValue appConfig.ui.icons.plus
   * @IconifyIcon
   */
  incrementIcon?: IconProps['name']
  /** Disable the increment button. */
  incrementDisabled?: boolean
  /**
   * Configure the decrement button. The `size` is inherited.
   * @defaultValue { color: 'neutral', variant: 'ghost' }
   */
  decrement?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed to decrement the value.
   * @defaultValue appConfig.ui.icons.minus
   * @IconifyIcon
   */
  decrementIcon?: IconProps['name']
  /** Disable the decrement button. */
  decrementDisabled?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  /** The value at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: T
  /** The value, or `null` for an empty field. Can be bound with `v-model`. */
  modelValue?: ApplyModifiers<T, Mod>
  modelModifiers?: Mod
  class?: any
  ui?: NumberInput['slots']
}

export interface NumberInputEmits<T extends NumberInputValue = NumberInputValue, Mod extends Pick<ModelModifiers, 'optional'> = Pick<ModelModifiers, 'optional'>> {
  'update:modelValue': [value: ApplyModifiers<T, Mod>]
  'valueChange': [value: NumberInputValue, details: ChangeDetails<NumberInputValueChangeReason>]
  'valueCommit': [value: NumberInputValue, details: CommitDetails<NumberInputValueChangeReason>]
  'blur': [event: FocusEvent]
  'change': [event: Event]
}

type StepSlotProps = (props: { atBound: boolean, disabled: boolean }) => VNode[]

export interface NumberInputSlots {
  leading?(props: { ui: NumberInput['ui'], state: NumberInputState }): VNode[]
  trailing?(props: { ui: NumberInput['ui'], state: NumberInputState }): VNode[]
  increment?: StepSlotProps
  decrement?: StepSlotProps
}
</script>

<script setup lang="ts" generic="T extends NumberInputValue = NumberInputValue, Mod extends Pick<ModelModifiers, 'optional'> = Pick<ModelModifiers, 'optional'>">
import { onMounted, onScopeDispose, computed, useTemplateRef, toRef } from 'vue'
import { NumberInput as NumberInputRoot, NumberInputGroup, NumberInputControl, NumberInputDecrement, NumberInputIncrement, createNumberInputController } from '@ui-sdk/vue/number-input'
import { createReusableTemplate } from '@vueuse/core'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { isFieldClick, useModelValue } from '../utils/field'
import { Slot, hasElement } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useNumberInputParts } from '../parts/number-input'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<NumberInputProps<T, Mod>>(), {
  orientation: 'horizontal',
  increment: true,
  decrement: true
})
const emits = defineEmits<NumberInputEmits<T, Mod>>()

const slots = defineSlots<NumberInputSlots>()

const props = useComponentProps<NumberInputProps<T, Mod>>('numberInput', _props, theme)

const { t, code } = useLocale()
const appConfig = useThemeConfig() as NumberInput['AppConfig']
const overrides = useComponentOverrides((ui: NumberInput['AppConfig']['ui']) => ui.numberInput)

const rootProps = useForwardProps(props, ['min', 'max', 'step', 'largeStep', 'smallStep', 'format', 'wheel', 'readOnly', 'required', 'form', 'debug'])

const { emitFormBlur, emitFormFocus, emitFormChange, emitFormInput, color: formFieldColor, size: formFieldSize, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<NumberInputProps<T, Mod>>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => null)

const { orientation, size: buttonGroupSize } = useButtonGroup<NumberInputProps<T, Mod>>(_props)

// The caller's controller or our own, exposed to step the value from a template ref
const ownController = createNumberInputController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  highlight: highlight.value,
  disabled: disabled.value,
  orientation: props.orientation,
  buttonGroup: orientation.value,
  increment: props.orientation === 'vertical' ? (!!props.increment || !!props.decrement) : !!props.increment,
  decrement: props.orientation === 'vertical' ? false : !!props.decrement,
  leading: !!slots.leading,
  trailing: !!slots.trailing
}))

// The parts take the classes of their theme slot from here
useNumberInputParts(ui, () => props.ui, ['increment', 'decrement'])

// eslint-disable-next-line vue/no-dupe-keys
const incrementIcon = computed(() => props.incrementIcon || (props.orientation === 'horizontal' ? appConfig.ui.icons.plus : appConfig.ui.icons.chevronUp))
// eslint-disable-next-line vue/no-dupe-keys
const decrementIcon = computed(() => props.decrementIcon || (props.orientation === 'horizontal' ? appConfig.ui.icons.minus : appConfig.ui.icons.chevronDown))

const steps = computed(() => ({
  increment: { part: NumberInputIncrement, icon: incrementIcon.value, label: t('numberInput.increment'), disabled: props.incrementDisabled, button: props.increment },
  decrement: { part: NumberInputDecrement, icon: decrementIcon.value, label: t('numberInput.decrement'), disabled: props.decrementDisabled, button: props.decrement }
}))

type Step = 'increment' | 'decrement'

const [DefineStep, ReuseStep] = createReusableTemplate<{ name: Step }>({ props: { name: String as PropType<Step> } })

const inputRef = useTemplateRef<{ $el: HTMLInputElement }>('inputRef')

function onValueChange(value: NumberInputValue, details: ChangeDetails<NumberInputValueChangeReason>) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  emits('update:modelValue', (props.modelModifiers?.optional ? value ?? undefined : value) as ApplyModifiers<T, Mod>)
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormInput()
  }
}

// A change is committed once the interaction ends: typing on Enter or blur, a step when the key or the button is released
function onValueCommit(value: NumberInputValue, details: CommitDetails<NumberInputValueChangeReason>) {
  emits('valueCommit', value, details)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))
  emitFormChange()
}

function onBlur(event: FocusEvent) {
  emitFormBlur()
  emits('blur', event)
}

// The box looks like the input, so a click on plain leading or trailing content
// goes to the input. A control in there keeps its own click.
function onGroupClick(event: MouseEvent) {
  if (isFieldClick(event)) {
    controller.value.focus()
  }
}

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
  inputRef: toRef(() => inputRef.value?.$el),
  /** The controller of the input: `getValue()`, `setValue(value)`, `increment()`, `decrement()` and `focus()`. */
  controller
})
</script>

<template>
  <DefineStep v-slot="{ name: step }">
    <component :is="steps[step].part" v-if="!!steps[step].button" :disabled="steps[step].disabled || (typeof steps[step].button === 'object' && steps[step].button.disabled) || undefined">
      <template #render="{ props: part, state }">
        <component :is="hasElement(slots[step]({ atBound: state.atBound, disabled: state.disabled })) ? Slot : 'button'" v-if="slots[step]" :aria-label="steps[step].label" v-bind="part" :class="ui[step]({ class: props.ui?.[step] })">
          <slot :name="step" :at-bound="state.atBound" :disabled="state.disabled" />
        </component>
        <UButton
          v-else
          :icon="steps[step].icon"
          color="neutral"
          variant="ghost"
          :size="size"
          :aria-label="steps[step].label"
          v-bind="{ ...(typeof steps[step].button === 'object' ? steps[step].button : {}), ...part }"
          :class="ui[step]({ class: [props.ui?.[step], typeof steps[step].button === 'object' && steps[step].button.class] })"
        />
      </template>
    </component>
  </DefineStep>

  <NumberInputRoot
    v-slot="{ state }"
    v-bind="rootProps"
    :value="model"
    :default-value="props.defaultValue"
    :locale="props.locale ?? code"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @value-commit="onValueCommit"
  >
    <NumberInputGroup @click="onGroupClick">
      <ReuseStep name="decrement" />

      <NumberInputControl
        :id="props.id"
        ref="inputRef"
        :aria-roledescription="t('numberInput.roledescription')"
        v-bind="{ ...$attrs }"
        :placeholder="props.placeholder"
        @blur="onBlur"
        @focus="emitFormFocus"
      />

      <span v-if="!!slots.trailing" data-slot="number-input-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
        <slot name="trailing" :ui="ui" :state="state" />
      </span>

      <ReuseStep name="increment" />

      <span v-if="!!slots.leading" data-slot="number-input-leading" :class="ui.leading({ class: props.ui?.leading })">
        <slot name="leading" :ui="ui" :state="state" />
      </span>
    </NumberInputGroup>
  </NumberInputRoot>
</template>
