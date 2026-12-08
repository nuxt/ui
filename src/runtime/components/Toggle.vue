<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { ToggleOptions, TogglePressedChangeReason } from '@ui-sdk/vue/toggle'
import theme from '../theme/toggle'
import type { ButtonProps, ButtonSlots } from './Button.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Toggle = ComponentConfig<typeof theme, AppConfig, 'toggle'>

export interface ToggleProps extends Omit<ToggleOptions, 'pressed' | 'onPressedChange'>, Omit<ButtonProps, Exclude<LinkPropsKeys, 'activeClass' | 'inactiveClass'> | 'type' | 'loadingAuto' | 'focusableWhenDisabled' | 'debug' | 'color' | 'variant' | 'activeColor' | 'activeVariant'> {
  id?: string
  /** Whether it's pressed. Can be bound with `v-model`. */
  modelValue?: boolean
  /**
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color']
  /**
   * @defaultValue 'ghost'
   */
  variant?: ButtonProps['variant']
  /**
   * The color of the toggle when pressed.
   * @defaultValue 'primary'
   */
  activeColor?: ButtonProps['color']
  /**
   * The variant of the toggle when pressed.
   * @defaultValue 'soft'
   */
  activeVariant?: ButtonProps['variant']
}

export interface ToggleEmits {
  'update:modelValue': [value: boolean]
  'pressedChange': [value: boolean, details: ChangeDetails<TogglePressedChangeReason>]
  'change': [event: Event]
}

export interface ToggleSlots extends ButtonSlots {}
</script>

<script setup lang="ts">
import { computed, mergeProps } from 'vue'
import { Toggle as ToggleRoot, createToggleController } from '@ui-sdk/vue/toggle'
import { useFieldControl } from '@ui-sdk/vue/field'
import { reactiveOmit } from '@vueuse/core'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { useFieldGroup } from '../composables/useFieldGroup'
import { omit } from '../utils'
import { tv } from '../utils/tv'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ToggleProps>(), {
  variant: 'ghost',
  activeColor: 'primary',
  activeVariant: 'soft'
})
const emits = defineEmits<ToggleEmits>()
const slots = defineSlots<ToggleSlots>()

const props = useComponentProps('toggle', _props, theme)

const overrides = useComponentOverrides((ui: Toggle['AppConfig']['ui']) => ui.toggle)

const rootProps = useForwardProps(props, ['defaultPressed', 'value', 'focusableWhenDisabled', 'debug'])
const buttonProps = useForwardProps(reactiveOmit(props, 'id', 'modelValue', 'defaultPressed', 'value', 'disabled', 'focusableWhenDisabled', 'controller', 'debug', 'color', 'size', 'class'))

const { size: formFieldSize, color: formFieldColor, disabled: formFieldDisabled, emitFormChange, emitFormInput } = useFormField<ToggleProps>(_props)

// UI SDK's Toggle doesn't join a Field: the field labels, describes and invalidates the button through its control attributes
const fieldControl = useFieldControl()

// The caller's controller or our own, exposed to press the toggle from a template ref
const controller = props.controller ?? createToggleController()

// The `neutral` default lives here rather than in `withDefaults`, so `useFormField` doesn't return it over `<UTheme :props>`
// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color ?? 'neutral')

const { size: fieldGroupSize } = useFieldGroup<ToggleProps>(_props)

const size = computed(() => fieldGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const ui = computed(() => tv(theme, overrides.value)())

function onPressedChange(value: boolean, details: ChangeDetails<TogglePressedChangeReason>) {
  emits('pressedChange', value, details)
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
  /** The controller of the toggle: `isPressed()`, `setPressed(pressed)`, `toggle()` and `focus()`. */
  controller
})
</script>

<template>
  <ToggleRoot
    v-bind="rootProps"
    :pressed="props.modelValue"
    :disabled="disabled"
    :controller="controller"
    data-slot="toggle"
    :class="ui.root({ class: props.class })"
    @pressed-change="onPressedChange"
  >
    <template #render="{ props: part, state }">
      <UButton
        v-bind="mergeProps(buttonProps, $attrs, part, fieldControl ? omit(fieldControl.props({ id: props.id }), ['data-slot']) : { id: props.id })"
        :color="color"
        :size="size"
        :active="state.pressed"
      >
        <template v-for="(_, slotName) in slots" #[slotName]="slotData">
          <slot :name="slotName" v-bind="slotData" />
        </template>
      </UButton>
    </template>
  </ToggleRoot>
</template>
