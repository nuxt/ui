<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { ToggleOptions, TogglePressedChangeReason, TogglePressedState } from '@ui-sdk/vue/toggle'
import theme from '../theme/toggle'
import type { ButtonProps, ButtonSlots } from './Button.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Toggle = ComponentConfig<typeof theme, AppConfig, 'toggle'>

export type { TogglePressedState, TogglePressedChangeReason, ToggleChangeOptions, ToggleState, ToggleIconState } from '@ui-sdk/vue/toggle'

export interface ToggleProps extends Omit<ToggleOptions, 'pressed' | 'onPressedChange'>, Omit<ButtonProps, Exclude<LinkPropsKeys, 'activeClass' | 'inactiveClass'> | 'type' | 'loadingAuto' | 'focusableWhenDisabled' | 'debug' | 'color' | 'variant' | 'activeColor' | 'activeVariant'> {
  id?: string
  /** Whether it's pressed. Can be bound with `v-model`. `'mixed'` shows it as partly pressed, like Bold over text that's only partly bold, and a press makes it `true`. */
  modelValue?: TogglePressedState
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

/** The props of the Button's slots, with whether the toggle is `pressed` or `mixed`. */
type SlotProps = Parameters<NonNullable<ButtonSlots['default']>>[0] & { pressed: boolean, mixed: boolean }

export interface ToggleSlots {
  leading?(props: SlotProps): VNode[]
  default?(props: SlotProps): VNode[]
  trailing?(props: SlotProps): VNode[]
}
</script>

<script setup lang="ts">
import { computed, mergeProps } from 'vue'
import { Toggle as ToggleRoot, createToggleController } from '@ui-sdk/vue/toggle'
import { reactiveOmit } from '@vueuse/core'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useFormField } from '../composables/useFormField'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { toggle } from '@ui-sdk/core/toggle'
import { usePartClasses } from '../utils/parts'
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

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => false)

// The caller's controller or our own, exposed to press the toggle from a template ref
const ownController = createToggleController()
const controller = computed(() => props.controller ?? ownController)

// The `neutral` default lives here rather than in `withDefaults`, so `useFormField` doesn't return it over `<UTheme :props>`
// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color ?? 'neutral')

const { size: buttonGroupSize } = useButtonGroup<ToggleProps>(_props)

const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const ui = computed(() => tv(theme, overrides.value)())

// The parts take the classes of their theme slot from here
usePartClasses([toggle], () => ui.value)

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
    :pressed="model"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @pressed-change="onPressedChange"
  >
    <template #render="{ props: part, state }">
      <UButton
        v-bind="mergeProps(buttonProps, $attrs, part, props.id ? { id: props.id } : {})"
        :color="color"
        :size="size"
        :active="state.pressed"
      >
        <template v-for="(_, slotName) in slots" #[slotName]="slotData">
          <slot :name="slotName" v-bind="slotData" :pressed="state.pressed" :mixed="state.mixed" />
        </template>
      </UButton>
    </template>
  </ToggleRoot>
</template>
