<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { InputGroupState, InputValueChangeReason, TextareaOptions } from '@ui-sdk/vue/textarea'
import theme from '../theme/textarea'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { TextareaHTMLAttributes } from '../types/html'
import type { ModelModifiers, ApplyModifiers } from '../types/input'
import type { ComponentConfig } from '../types/tv'

type Textarea = ComponentConfig<typeof theme, AppConfig, 'textarea'>

export type { TextareaSubmitDetails, TextareaState } from '@ui-sdk/vue/textarea'

type TextareaValue = string | number | null

export interface TextareaProps<T extends TextareaValue = TextareaValue, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> extends Omit<TextareaOptions, 'value' | 'defaultValue' | 'onValueChange'>, UseComponentIconsProps, /** @vue-ignore */ Omit<TextareaHTMLAttributes, 'name' | 'placeholder' | 'required' | 'autofocus' | 'disabled' | 'readonly' | 'rows' | 'onSubmit'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  id?: string
  name?: string
  /** The placeholder text when the textarea is empty. */
  placeholder?: string
  /**
   * @defaultValue 'primary'
   */
  color?: Textarea['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: Textarea['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Textarea['variants']['size']
  required?: boolean
  readOnly?: boolean
  autofocus?: boolean
  autofocusDelay?: number
  disabled?: boolean
  /**
   * The number of rows, and the least it shrinks to with `autoResize`.
   * @defaultValue 3
   */
  rows?: number
  /** The most rows it grows to with `autoResize`, past which it scrolls. */
  maxrows?: number
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /** The value at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: ApplyModifiers<T, Mod>
  modelValue?: ApplyModifiers<T, Mod>
  modelModifiers?: Mod
  class?: any
  ui?: Textarea['slots']
}

export interface TextareaEmits<T extends TextareaValue = TextareaValue, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>> {
  'update:modelValue': [value: ApplyModifiers<T, Mod>]
  'valueChange': [value: string, details: ChangeDetails<InputValueChangeReason>]
  'blur': [event: FocusEvent]
  'change': [event: Event]
}

type SlotProps = (props: { ui: Textarea['ui'], state: InputGroupState }) => VNode[]

export interface TextareaSlots {
  leading?: SlotProps
  default?: SlotProps
  trailing?: SlotProps
}
</script>

<script setup lang="ts" generic="T extends TextareaValue, Mod extends Omit<ModelModifiers, 'lazy'> = Omit<ModelModifiers, 'lazy'>">
import { ref, toRef, watch, computed, useTemplateRef, onMounted, onScopeDispose } from 'vue'
import { InputGroup } from '@ui-sdk/vue/input'
import { Textarea as TextareaRoot, createInputController } from '@ui-sdk/vue/textarea'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFormField } from '../composables/useFormField'
import { isEmpty, looseToNumber } from '../utils'
import { tv } from '../utils/tv'
import { getAvatarSize } from '../utils/size'
import { useTextareaParts } from '../parts/textarea'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TextareaProps<T, Mod>>(), {
  rows: 3,
  autofocusDelay: 0
})
const emits = defineEmits<TextareaEmits<T, Mod>>()
const slots = defineSlots<TextareaSlots>()

const props = useComponentProps<TextareaProps<T, Mod>>('textarea', _props, theme)

const overrides = useComponentOverrides((ui: Textarea['AppConfig']['ui']) => ui.textarea)

const { emitFormFocus, emitFormBlur, emitFormInput, emitFormChange, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<TextareaProps<T>>(_props, { deferInputValidation: true })

// The caller's controller or our own, exposed to set, clear and focus the textarea from a template ref
const ownController = createInputController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)
// eslint-disable-next-line vue/no-dupe-keys
const disabled = computed(() => formFieldDisabled.value ?? props.disabled)
const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props)

const avatarSize = computed(() => getAvatarSize(size.value))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  loading: props.loading,
  highlight: highlight.value,
  autoResize: props.autoResize,
  leading: isLeading.value || !!props.avatar || !!slots.leading,
  trailing: isTrailing.value || !!slots.trailing
}))

// The parts take the classes of their theme slot from here
useTextareaParts(ui, () => props.ui)

// UI SDK sizes the textarea to its text: `rows` and `maxrows` bound it, as UI SDK asks, in lines of its own text
const bounds = computed(() => props.autoResize
  ? {
      minHeight: `calc(${props.rows} * 1lh + 2 * var(--ui-control-py))`,
      maxHeight: props.maxrows ? `calc(${props.maxrows} * 1lh + 2 * var(--ui-control-py))` : undefined
    }
  : undefined)

// The attributes the textarea only gets when they're set, so the Field around it gives its own
const textareaAttrs = computed(() => Object.fromEntries(Object.entries({ id: props.id, name: name.value, disabled: disabled.value }).filter(([, value]) => value !== undefined)))

function toText(value: unknown) {
  return value === null || value === undefined ? '' : String(value)
}

// The modifiers, applied to the text as `v-model` on a native textarea does
function toModel(text: string): ApplyModifiers<T, Mod> {
  let value: unknown = text

  if (props.modelModifiers?.trim) {
    value = text.trim()
  }

  if (props.modelModifiers?.number) {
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

// The text the textarea shows. The model follows it through the modifiers, and it
// follows the model when the model changes to something else.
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
  // The text is trimmed once it's committed, as `v-model.trim` does on a native textarea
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

const textareaRef = useTemplateRef<{ $el: HTMLTextAreaElement }>('textareaRef')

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
  textareaRef: toRef(() => textareaRef.value?.$el),
  /** The controller of the textarea: `getValue()`, `setValue(value)`, `clear()` and `focus()`. */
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
      <TextareaRoot
        ref="textareaRef"
        :value="text"
        :default-value="toText(props.defaultValue)"
        :rows="props.rows"
        :placeholder="props.placeholder"
        :read-only="props.readOnly"
        :required="props.required"
        :auto-resize="props.autoResize"
        :submit-shortcut="props.submitShortcut"
        :on-submit="props.onSubmit"
        :controller="controller"
        :debug="props.debug"
        :style="bounds"
        v-bind="{ ...$attrs, ...textareaAttrs }"
        @value-change="onValueChange"
        @change="onChange"
        @blur="onBlur"
        @focus="emitFormFocus"
      />

      <slot :ui="ui" :state="state" />

      <span v-if="isLeading || !!props.avatar || !!slots.leading" data-slot="textarea-leading" :class="ui.leading({ class: props.ui?.leading })">
        <slot name="leading" :ui="ui" :state="state">
          <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="textarea-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
          <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="textarea-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
        </slot>
      </span>

      <span v-if="isTrailing || !!slots.trailing" data-slot="textarea-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
        <slot name="trailing" :ui="ui" :state="state">
          <UIcon v-if="trailingIconName" :name="trailingIconName" data-slot="textarea-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, loading: props.loading && !isLeading })" />
        </slot>
      </span>
    </template>
  </InputGroup>
</template>
