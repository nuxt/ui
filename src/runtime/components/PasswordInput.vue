<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { InputValueChangeReason, PasswordInputOptions, PasswordInputState, PasswordInputVisibleChangeReason } from '@ui-sdk/vue/password-input'
import theme from '../theme/password-input'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { InputHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type PasswordInput = ComponentConfig<typeof theme, AppConfig, 'passwordInput'>

export type { PasswordInputVisibleChangeReason, PasswordInputState } from '@ui-sdk/vue/password-input'

/**
 * The toggle: a Button, with its props.
 */
export type PasswordInputToggleProps = Omit<ButtonProps, LinkPropsKeys>

export interface PasswordInputProps extends Omit<PasswordInputOptions, 'value' | 'defaultValue' | 'onValueChange' | 'onVisibleChange'>, /** @vue-ignore */ Omit<InputHTMLAttributes, 'name' | 'type' | 'placeholder' | 'required' | 'autocomplete' | 'autofocus' | 'disabled' | 'readonly' | 'form' | 'size'> {
  id?: string
  /** The placeholder text when the input is empty. */
  placeholder?: string
  /**
   * @defaultValue 'primary'
   */
  color?: PasswordInput['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: PasswordInput['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: PasswordInput['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * Display an icon before the input.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * Display the button that shows and hides the password.
   * @defaultValue true
   */
  toggle?: boolean | PasswordInputToggleProps
  /**
   * The icon of the toggle while the password is hidden.
   * @defaultValue appConfig.ui.icons.eye
   * @IconifyIcon
   */
  showIcon?: IconProps['name']
  /**
   * The icon of the toggle while the password is shown.
   * @defaultValue appConfig.ui.icons.eyeOff
   * @IconifyIcon
   */
  hideIcon?: IconProps['name']
  autofocus?: boolean
  autofocusDelay?: number
  /** The password at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: string
  /** The password. Can be bound with `v-model`. */
  modelValue?: string
  class?: any
  ui?: PasswordInput['slots']
}

export interface PasswordInputEmits {
  'update:modelValue': [value: string]
  'valueChange': [value: string, details: ChangeDetails<InputValueChangeReason>]
  'update:visible': [visible: boolean]
  'visibleChange': [visible: boolean, details: ChangeDetails<PasswordInputVisibleChangeReason>]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
  'change': [event: Event]
}

type SlotProps = (props: { ui: PasswordInput['ui'], state: PasswordInputState }) => VNode[]

export interface PasswordInputSlots {
  leading?: SlotProps
  trailing?: SlotProps
}
</script>

<script setup lang="ts">
import { computed, onMounted, onScopeDispose, toRef, useTemplateRef } from 'vue'
import { PasswordInput as PasswordInputRoot, PasswordInputControl, PasswordInputToggle, createPasswordInputController } from '@ui-sdk/vue/password-input'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { omit } from '../utils'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { usePasswordInputParts } from '../parts/password-input'
import UIcon from './Icon.vue'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<PasswordInputProps>(), {
  toggle: true,
  autofocusDelay: 0
})
const emits = defineEmits<PasswordInputEmits>()
const slots = defineSlots<PasswordInputSlots>()

const props = useComponentProps<PasswordInputProps>('passwordInput', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as PasswordInput['AppConfig']
const overrides = useComponentOverrides((ui: PasswordInput['AppConfig']['ui']) => ui.passwordInput)

const rootProps = useForwardProps(props, ['visible', 'defaultVisible', 'autoComplete', 'form', 'required', 'readOnly', 'debug'])

const { emitFormBlur, emitFormFocus, emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<PasswordInputProps>(_props, { deferInputValidation: true })

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => '')

const { orientation, size: buttonGroupSize } = useButtonGroup<PasswordInputProps>(_props)

// The caller's controller or our own, exposed to set, show and focus the password from a template ref
const ownController = createPasswordInputController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const toggleProps = computed<PasswordInputToggleProps>(() => typeof props.toggle === 'object' ? props.toggle : {})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  highlight: highlight.value,
  leading: !!props.icon || !!slots.leading,
  trailing: !!props.toggle || !!slots.trailing,
  buttonGroup: orientation.value
}))

// The parts take the classes of their theme slot from here
usePasswordInputParts(ui, () => props.ui, ['toggle'])

function onValueChange(value: string, details: ChangeDetails<InputValueChangeReason>) {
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

function onVisibleChange(visible: boolean, details: ChangeDetails<PasswordInputVisibleChangeReason>) {
  emits('visibleChange', visible, details)
  if (details.canceled) {
    return
  }

  emits('update:visible', visible)
}

function onChange(event: Event) {
  emitFormChange()
  emits('change', event)
}

function onBlur(event: FocusEvent) {
  emitFormBlur()
  emits('blur', event)
}

function onFocus(event: FocusEvent) {
  emitFormFocus()
  emits('focus', event)
}

const inputRef = useTemplateRef<{ $el: HTMLInputElement }>('inputRef')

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
  /** The controller of the input: `getValue()`, `setValue(value)`, `clear()`, `isVisible()`, `setVisible(visible)`, `toggleVisible()` and `focus()`. */
  controller
})
</script>

<template>
  <PasswordInputRoot
    v-slot="{ state }"
    v-bind="rootProps"
    :value="model"
    :default-value="props.defaultValue ?? ''"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @visible-change="onVisibleChange"
  >
    <PasswordInputControl
      :id="props.id"
      ref="inputRef"
      :placeholder="props.placeholder"
      v-bind="$attrs"
      @change="onChange"
      @blur="onBlur"
      @focus="onFocus"
    />

    <span v-if="!!props.icon || !!slots.leading" data-slot="password-input-leading" :class="ui.leading({ class: props.ui?.leading })">
      <slot name="leading" :ui="ui" :state="state">
        <UIcon v-if="props.icon" :name="props.icon" data-slot="password-input-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
      </slot>
    </span>

    <span v-if="!!props.toggle || !!slots.trailing" data-slot="password-input-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
      <slot name="trailing" :ui="ui" :state="state" />

      <PasswordInputToggle v-if="!!props.toggle">
        <template #render="{ props: togglePart, state: toggleState }">
          <UButton
            :icon="toggleState.visible ? (props.hideIcon || appConfig.ui.icons.eyeOff) : (props.showIcon || appConfig.ui.icons.eye)"
            :size="size"
            color="neutral"
            variant="ghost"
            :aria-label="t('passwordInput.show')"
            data-slot="password-input-toggle"
            v-bind="{ ...omit(toggleProps, ['class']), ...togglePart }"
            :class="ui.toggle({ class: [props.ui?.toggle, toggleProps.class] })"
          />
        </template>
      </PasswordInputToggle>
    </span>
  </PasswordInputRoot>
</template>
