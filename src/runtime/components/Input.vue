<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { InputOptions, InputGroupState, InputValueChangeReason } from '@ui-sdk/vue/input'
import theme from '../theme/input'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { InputHTMLAttributes } from '../types/html'
import type { ModelModifiers, ApplyModifiers } from '../types/input'
import type { AcceptableValue } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Input = ComponentConfig<typeof theme, AppConfig, 'input'>

export type { InputState, InputGroupState } from '@ui-sdk/vue/input'

export type InputValue = AcceptableValue

/**
 * The clear button: a Button, with its props.
 */
export interface InputClearProps extends Partial<Omit<ButtonProps, LinkPropsKeys>> {}

export interface InputProps<T extends InputValue = InputValue, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends Omit<InputOptions, 'value' | 'defaultValue' | 'onValueChange'>, UseComponentIconsProps, /** @vue-ignore */ Omit<InputHTMLAttributes, 'name' | 'type' | 'placeholder' | 'required' | 'autocomplete' | 'autofocus' | 'disabled' | 'readonly'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  id?: string
  name?: string
  type?: InputHTMLAttributes['type']
  /** The placeholder text when the input is empty. */
  placeholder?: string
  /**
   * @defaultValue 'primary'
   */
  color?: Input['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: Input['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Input['variants']['size']
  required?: boolean
  readOnly?: boolean
  autocomplete?: InputHTMLAttributes['autocomplete']
  autofocus?: boolean
  autofocusDelay?: number
  disabled?: boolean
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * Display a clear button in the trailing while there is text to clear. Escape clears it too.
   * @defaultValue false
   */
  clear?: boolean | InputClearProps
  /**
   * The icon displayed in the clear button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  clearIcon?: IconProps['name']
  modelValue?: ApplyModifiers<T, Mod>
  /** The value at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: ApplyModifiers<T, Mod>
  modelModifiers?: Mod
  class?: any
  ui?: Input['slots']
}

export interface InputEmits<T extends InputValue = InputValue, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> {
  'update:modelValue': [value: ApplyModifiers<T, Mod>]
  'valueChange': [value: string, details: ChangeDetails<InputValueChangeReason>]
  'blur': [event: FocusEvent]
  'change': [event: Event]
}

type SlotProps = (props: { ui: Input['ui'], state: InputGroupState }) => VNode[]

export interface InputSlots {
  leading?: SlotProps
  default?: SlotProps
  trailing?: SlotProps
}
</script>

<script setup lang="ts" generic="T extends InputValue, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { ref, toRef, watch, computed, useTemplateRef, onMounted, onScopeDispose } from 'vue'
import { Input as InputRoot, InputGroup, InputClear, createInputController } from '@ui-sdk/vue/input'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { isEmpty, looseToNumber, omit } from '../utils'
import { tv } from '../utils/tv'
import { getAvatarSize } from '../utils/size'
import { useInputParts } from '../parts/input'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<InputProps<T, Mod>>(), {
  type: 'text',
  autocomplete: 'off',
  autofocusDelay: 0
})
const emits = defineEmits<InputEmits<T, Mod>>()
const slots = defineSlots<InputSlots>()

const props = useComponentProps<InputProps<T, Mod>>('input', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Input['AppConfig']
const overrides = useComponentOverrides((ui: Input['AppConfig']['ui']) => ui.input)

const { emitFormBlur, emitFormInput, emitFormChange, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled, emitFormFocus } = useFormField<InputProps<T>>(_props, { deferInputValidation: true })

const { orientation, size: buttonGroupSize } = useButtonGroup<InputProps<T>>(_props)
const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props)

// The caller's controller or our own, exposed to set, clear and focus the input from a template ref
const ownController = createInputController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)
// eslint-disable-next-line vue/no-dupe-keys
const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const avatarSize = computed(() => getAvatarSize(size.value))

const clearProps = computed<InputClearProps>(() => typeof props.clear === 'object' ? props.clear : {})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  type: props.type as Input['variants']['type'],
  color: color.value,
  variant: props.variant,
  size: size.value,
  loading: props.loading,
  highlight: highlight.value,
  clear: !!props.clear,
  leading: isLeading.value || !!props.avatar || !!slots.leading,
  trailing: isTrailing.value || !!slots.trailing,
  buttonGroup: orientation.value
}))

// The parts take the classes of their theme slot from here
useInputParts(ui, () => props.ui, ['clear'])

// The clear button sits in the trailing, which is there while it shows. Read from our own text and props, not
// the group's state: the group only finds its input once mounted, so its state is empty on the server and on the first render
function hasTrailing() {
  return isTrailing.value || !!slots.trailing || (!!props.clear && text.value !== '' && !disabled.value && !props.readOnly)
}

// The attributes the input only gets when they're set, so the Field around it gives its own
const inputAttrs = computed(() => Object.fromEntries(Object.entries({ id: props.id, name: name.value, disabled: disabled.value }).filter(([, value]) => value !== undefined)))

function toText(value: unknown) {
  return value === null || value === undefined ? '' : String(value)
}

// The modifiers, applied to the text as `v-model` on a native input does
function toModel(text: string): ApplyModifiers<T, Mod> {
  let value: unknown = text

  if (props.modelModifiers?.trim) {
    value = text.trim()
  }

  if (props.modelModifiers?.number || props.type === 'number') {
    value = looseToNumber(value)
  }

  // Only empty values are mapped, `0` is a value on its own with the `number` modifier
  if (props.modelModifiers?.nullable && isEmpty(value)) {
    value = null
  }

  if (props.modelModifiers?.optional && !props.modelModifiers?.nullable && value !== null && isEmpty(value)) {
    value = undefined
  }

  return value as ApplyModifiers<T, Mod>
}

// The text the input shows. The model follows it through the modifiers, so `1.50` stays as
// typed with `.number`, and it follows the model when the model changes to something else.
// A bound `null` is an empty model: only an unbound one starts from `defaultValue`
const text = ref(toText(props.modelValue !== undefined ? props.modelValue : props.defaultValue))

watch(() => props.modelValue, (value) => {
  if (value !== toModel(text.value)) {
    text.value = toText(value)
  }
})

function onValueChange(value: string, details: ChangeDetails<InputValueChangeReason>) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  text.value = value
  emits('update:modelValue', toModel(value))
  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormInput()
  }
  // A value set from code, by an agent for one, is committed: no blur or Enter follows
  if (details.reason === 'imperative') {
    emitFormChange()
  }
}

function onChange(event: Event) {
  // The text is trimmed once it's committed, as `v-model.trim` does on a native input
  if (props.modelModifiers?.trim) {
    text.value = text.value.trim()
  }

  emitFormChange()
  emits('change', event)
}

function onBlur(event: FocusEvent) {
  emitFormBlur()
  emits('blur', event)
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
  /** The controller of the input: `getValue()`, `setValue(value)`, `clear()` and `focus()`. */
  controller
})
</script>

<template>
  <InputGroup :debug="props.debug" :class="props.class">
    <template v-if="props.as" #render="{ props: group, children }">
      <component :is="props.as" v-bind="group">
        <component :is="children" />
      </component>
    </template>

    <template #default="{ state }">
      <InputRoot
        ref="inputRef"
        :value="text"
        :default-value="toText(props.defaultValue)"
        :type="props.type"
        :placeholder="props.placeholder"
        :read-only="props.readOnly"
        :required="props.required"
        :autocomplete="props.autocomplete"
        :controller="controller"
        :debug="props.debug"
        v-bind="{ ...$attrs, ...inputAttrs }"
        :trailing="hasTrailing()"
        @value-change="onValueChange"
        @change="onChange"
        @blur="onBlur"
        @focus="emitFormFocus"
      />

      <slot :ui="ui" :state="state" />

      <span v-if="isLeading || !!props.avatar || !!slots.leading" data-slot="input-leading" :class="ui.leading({ class: props.ui?.leading })">
        <slot name="leading" :ui="ui" :state="state">
          <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="input-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
          <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="input-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
        </slot>
      </span>

      <span v-if="hasTrailing()" data-slot="input-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
        <InputClear v-if="!!props.clear">
          <template #render="{ props: clearPart }">
            <UButton
              :icon="props.clearIcon || appConfig.ui.icons.close"
              :size="size"
              color="neutral"
              variant="ghost"
              :aria-label="t('input.clear')"
              data-slot="input-clear"
              v-bind="{ ...omit(clearProps, ['class']), ...clearPart }"
              :class="ui.clear({ class: [props.ui?.clear, clearProps.class] })"
            />
          </template>
        </InputClear>

        <slot name="trailing" :ui="ui" :state="state">
          <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="input-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
        </slot>
      </span>
    </template>
  </InputGroup>
</template>
