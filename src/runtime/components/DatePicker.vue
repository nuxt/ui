<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails, DismissAttemptDetails } from '@ui-sdk/core'
import type { DatePickerOptions, DatePickerMode, DatePickerValue, DatePickerState, DatePickerContentProps, DatePickerController, DatePickerValueChangeReason, DatePickerMonthChangeReason, DatePickerOpenChangeReason, DatePickerDismissReason } from '@ui-sdk/vue/date-picker'
import theme from '../theme/date-picker'
import type { AvatarProps } from './Avatar.vue'
import type { ButtonProps } from './Button.vue'
import type { CalendarProps, CalendarSlots } from './Calendar.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type DatePicker = ComponentConfig<typeof theme, AppConfig, 'datePicker'>

export type { DatePickerMode, DatePickerValue, DatePickerValueChangeReason, DatePickerMonthChangeReason, DatePickerOpenChangeReason, DatePickerDismissReason, DatePickerChangeOptions, DatePickerState, DatePickerClearState, DatePickerContentState, DatePickerHintState, DatePickerInputState, DatePickerPresetState, DatePickerTriggerState, DatePickerContentProps } from '@ui-sdk/vue/date-picker'

/** The value for a mode: an ISO date or `null`, or `[start, end]` or `null`. */
export type DatePickerModelValue<M extends DatePickerMode = 'single'> = M extends 'range' ? [string, string] | null : string | null

export interface DatePickerPreset<M extends DatePickerMode = 'single'> {
  label: string
  /** The value it selects: an ISO date, or `[start, end]` in range mode. */
  value: Exclude<DatePickerModelValue<M>, null>
}

export interface DatePickerProps<M extends DatePickerMode = 'single'> extends Omit<DatePickerOptions, 'mode' | 'value' | 'defaultValue' | 'controller' | 'onValueChange' | 'onMonthChange' | 'onOpenChange' | 'onOpenChangeComplete' | 'onDismissAttempt'> {
  /** The id of the start input, or of the input of a single date. */
  id?: string
  /**
   * How many dates it selects: one, or a range from a start to an end, with an input for each.
   * @defaultValue 'single'
   */
  mode?: M
  /** The value: an ISO date like `'2026-10-16'`, `[start, end]` in range mode, or `null`. Can be bound with `v-model`. */
  modelValue?: DatePickerModelValue<M>
  /** The value at first, when uncontrolled. A form reset returns to it. */
  defaultValue?: DatePickerModelValue<M>
  /** The text of the empty inputs. Defaults to the format of the locale, like `MM/DD/YYYY`. */
  placeholder?: string
  /**
   * @defaultValue 'primary'
   */
  color?: DatePicker['variants']['color']
  /**
   * @defaultValue 'outline'
   */
  variant?: DatePicker['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: DatePicker['variants']['size']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * Display an icon at the start of the field.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** Display an avatar at the start of the field. */
  avatar?: AvatarProps
  /** When `true`, the icon at the start of the field turns into the loading icon. */
  loading?: boolean
  /**
   * The icon when the `loading` prop is `true`.
   * @defaultValue appConfig.ui.icons.loading
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  /**
   * The button that opens the calendar. The `size` is inherited.
   * @defaultValue { color: 'neutral', variant: 'ghost' }
   */
  trigger?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon of the button that opens the calendar.
   * @defaultValue appConfig.ui.icons.calendar
   * @IconifyIcon
   */
  triggerIcon?: IconProps['name']
  /**
   * Display a button to clear the value, while there is one. The `size` is inherited.
   * @defaultValue false
   */
  clear?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon of the clear button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  clearIcon?: IconProps['name']
  /**
   * The icon between the two inputs of a range.
   * @defaultValue appConfig.ui.icons.minus
   * @IconifyIcon
   */
  separatorIcon?: IconProps['name']
  /** Values to pick in one press beside the calendar, like the last 7 days. Each has a fixed `label` and `value`. */
  presets?: DatePickerPreset<M>[]
  /**
   * The content of the picker: its position against the field or an `anchor`, where focus goes when it closes and `keepMounted`.
   * @defaultValue { side: 'bottom', align: 'start', sideOffset: 8, collisionPadding: 8 }
   */
  content?: Omit<DatePickerContentProps, 'container'>
  /** The props of the [Calendar](/docs/components/calendar) in the content, like `monthSelect`, `weekNumbers` or `ui`. Its value, months and bounds are the picker's. */
  calendar?: Pick<CalendarProps, 'monthControls' | 'yearControls' | 'monthSelect' | 'yearSelect' | 'weekNumbers' | 'nextYear' | 'nextMonth' | 'prevYear' | 'prevMonth' | 'nextYearIcon' | 'nextMonthIcon' | 'prevYearIcon' | 'prevMonthIcon' | 'color' | 'variant' | 'size' | 'class' | 'ui'>
  /** Drives it from anywhere: sets the value and the month, opens and closes it. Create one with `createDatePickerController()`. */
  controller?: DatePickerController
  autofocus?: boolean
  autofocusDelay?: number
  class?: any
  ui?: DatePicker['slots']
}

export interface DatePickerEmits<M extends DatePickerMode = 'single'> {
  'update:modelValue': [value: DatePickerModelValue<M>]
  'valueChange': [value: DatePickerModelValue<M>, details: ChangeDetails<DatePickerValueChangeReason>]
  'update:month': [month: string]
  'monthChange': [month: string, details: ChangeDetails<DatePickerMonthChangeReason>]
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: ChangeDetails<DatePickerOpenChangeReason>]
  /** Runs once the calendar has finished opening or closing, after any animation. */
  'openChangeComplete': [open: boolean]
  /** Runs when `dismissible` refused a dismissal made on purpose. */
  'dismissAttempt': [details: DismissAttemptDetails<DatePickerDismissReason>]
  'change': [event: Event]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}

export interface DatePickerSlots extends CalendarSlots {
  leading?(props: { ui: DatePicker['ui'] }): VNode[]
  trailing?(props: { ui: DatePicker['ui'], state: DatePickerState }): VNode[]
}
</script>

<script setup lang="ts" generic="M extends DatePickerMode = 'single'">
import { computed, mergeProps, onMounted, onScopeDispose, provide, ref, toRef, useTemplateRef, watch } from 'vue'
import { defu } from 'defu'
import { DatePicker as DatePickerRoot, DatePickerInput, DatePickerTrigger, DatePickerClear, DatePickerContent, DatePickerPreset as DatePickerPresetPart, createDatePickerController } from '@ui-sdk/vue/date-picker'
import { datePattern, formatDate, formatDateRange, todayDate } from '@ui-sdk/vue/date'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { omit } from '../utils'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { getAvatarSize } from '../utils/size'
import { useDatePickerParts } from '../parts/date-picker'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'
import UCalendar, { calendarPickerKey } from './Calendar.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<DatePickerProps<M>>(), {
  showOutsideDays: true,
  trigger: true,
  autofocusDelay: 0
})
const emits = defineEmits<DatePickerEmits<M>>()
const slots = defineSlots<DatePickerSlots>()

const props = useComponentProps<DatePickerProps<M>>('datePicker', _props, theme)

const { t, code } = useLocale()
const appConfig = useThemeConfig() as DatePicker['AppConfig']
const overrides = useComponentOverrides((ui: DatePicker['AppConfig']['ui']) => ui.datePicker)

const rootProps = useForwardProps(props, ['mode', 'month', 'defaultMonth', 'open', 'defaultOpen', 'closeOnSelect', 'presentation', 'dismissible', 'min', 'max', 'unavailable', 'readOnly', 'months', 'pageBy', 'weekStartsOn', 'weekdayFormat', 'monthFormat', 'fixedWeeks', 'showOutsideDays', 'today', 'timeZone', 'minDays', 'maxDays', 'allowUnavailable', 'startName', 'endName', 'form', 'required', 'container', 'debug'])
const contentProps = toRef(() => defu(props.content, { side: 'bottom', align: 'start', sideOffset: 8, collisionPadding: 8 }) as DatePickerContentProps)

const { emitFormBlur, emitFormFocus, emitFormChange, emitFormInput, size: formFieldSize, color: formFieldColor, name, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<DatePickerProps<M>>(_props)

// With `v-model` bound, a model set back to `undefined` empties the control
const model = useModelValue(() => props.modelValue, () => null)
const { orientation, size: buttonGroupSize } = useButtonGroup<DatePickerProps<M>>(_props)
const { isLeading, leadingIconName } = useComponentIcons(toRef(() => ({ icon: props.icon, avatar: props.avatar, loading: props.loading, loadingIcon: props.loadingIcon })))

// The caller's controller or our own, exposed to drive the picker from a template ref
const ownController = createDatePickerController()
// eslint-disable-next-line vue/no-dupe-keys
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => buttonGroupSize.value ?? formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)

const avatarSize = computed(() => getAvatarSize(size.value))

const locale = computed(() => props.locale ?? code.value)

// eslint-disable-next-line vue/no-dupe-keys
const placeholder = computed(() => props.placeholder ?? datePattern(locale.value).placeholder)

const range = computed(() => props.mode === 'range')

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value,
  variant: props.variant,
  size: size.value,
  highlight: highlight.value,
  loading: props.loading,
  leading: isLeading.value || !!props.avatar || !!slots.leading,
  mode: props.mode,
  buttonGroup: orientation.value
}))

// The parts take the classes of their theme slot from here
useDatePickerParts(ui, () => props.ui, ['clear', 'trigger', 'preset'])

const triggerProps = computed(() => typeof props.trigger === 'object' ? props.trigger : {})
const clearProps = computed(() => typeof props.clear === 'object' ? props.clear : {})

// UI SDK names the trigger in English: this is its label in the locale, with the date it holds
function triggerLabel(value: unknown) {
  const label = t(range.value ? 'datePicker.triggerRange' : 'datePicker.trigger')
  if (!value) {
    return label
  }

  return Array.isArray(value)
    ? `${label}, ${formatDateRange(value[0], value[1], locale.value)}`
    : `${label}, ${formatDate(value as string, locale.value)}`
}

// The month a closed picker opens on, before the controller is connected: the month of the value, else today's
function firstMonth(): string {
  // A bound `null` is a cleared value, not an unbound one
  const value: string | readonly string[] | null | undefined = props.modelValue !== undefined ? props.modelValue : props.defaultValue
  const date = typeof value === 'string' ? value : value?.[0]
  return (date ?? props.today ?? todayDate(props.timeZone)).slice(0, 7)
}

// The calendar in the content renders its parts on the picker's calendar, so it needs the month shown
const month = ref<string | undefined>(props.month ?? props.defaultMonth)

watch(() => props.month, (value) => {
  if (value) {
    month.value = value
  }
})

provide(calendarPickerKey, {
  // The content can render with the picker, before it is mounted: the controller knows the month by then
  month: () => month.value || controller.value.getMonth() || firstMonth(),
  disabled: () => !!disabled.value,
  months: () => props.months ?? 1,
  min: () => props.min,
  max: () => props.max,
  setMonth: (value, options) => controller.value.setMonth(value, options)
})

// UI SDK's value is the one of the mode the picker was given
function onValueChange(_value: DatePickerValue, details: ChangeDetails<DatePickerValueChangeReason>) {
  const value = _value as DatePickerModelValue<M>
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

function onMonthChange(value: string, details: ChangeDetails<DatePickerMonthChangeReason>) {
  emits('monthChange', value, details)
  if (details.canceled) {
    return
  }

  month.value = value
  emits('update:month', value)
}

function onOpenChange(open: boolean, details: ChangeDetails<DatePickerOpenChangeReason>) {
  emits('openChange', open, details)
  if (!details.canceled) {
    emits('update:open', open)
  }
}

// Focus moves between the inputs, the buttons and the calendar, so only entering or leaving the picker counts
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

const inputRef = useTemplateRef<{ $el: HTMLInputElement }>('inputRef')

let autofocusTimeoutId: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  autofocusTimeoutId = setTimeout(() => {
    if (props.autofocus) {
      inputRef.value?.$el?.focus()
    }
  }, props.autofocusDelay)
})

onScopeDispose(() => clearTimeout(autofocusTimeoutId))

defineExpose({
  inputRef: toRef(() => inputRef.value?.$el),
  /** The controller of the picker: `getValue()`, `setValue(value)`, `clear()`, `getMonth()`, `setMonth(month)`, `open()`, `close()`, `toggle()` and `focus(date?)`. */
  controller
})
</script>

<template>
  <DatePickerRoot
    v-slot="{ state }"
    v-bind="rootProps"
    :value="model"
    :default-value="props.defaultValue"
    :locale="locale"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @month-change="onMonthChange"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
    @dismiss-attempt="emits('dismissAttempt', $event)"
    @focusout="onFocusOut"
    @focusin="onFocusIn"
  >
    <DatePickerInput
      :id="props.id"
      ref="inputRef"
      :placeholder="placeholder"
      v-bind="$attrs"
    />

    <template v-if="range">
      <UIcon :name="props.separatorIcon || appConfig.ui.icons.minus" data-slot="date-picker-separator-icon" :class="ui.separatorIcon({ class: props.ui?.separatorIcon })" />
      <DatePickerInput end :placeholder="placeholder" />
    </template>

    <span v-if="isLeading || !!props.avatar || !!slots.leading" data-slot="date-picker-leading" :class="ui.leading({ class: props.ui?.leading })">
      <slot name="leading" :ui="ui">
        <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="date-picker-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
        <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="date-picker-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
      </slot>
    </span>

    <span v-if="!!slots.trailing || !!props.clear || !!props.trigger" data-slot="date-picker-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
      <slot name="trailing" :ui="ui" :state="state" />

      <DatePickerClear v-if="!!props.clear">
        <template #render="{ props: part, state: clearState }">
          <UButton
            v-if="!clearState.empty"
            :icon="props.clearIcon || appConfig.ui.icons.close"
            :size="size"
            color="neutral"
            variant="ghost"
            :aria-label="t('datePicker.clear')"
            data-slot="date-picker-clear"
            v-bind="mergeProps(omit(clearProps, ['class']), part)"
            :class="ui.clear({ class: [props.ui?.clear, clearProps.class] })"
          />
        </template>
      </DatePickerClear>

      <DatePickerTrigger v-if="!!props.trigger">
        <template #render="{ props: part }">
          <UButton
            :icon="props.triggerIcon || appConfig.ui.icons.calendar"
            :size="size"
            color="neutral"
            variant="ghost"
            data-slot="date-picker-trigger"
            v-bind="mergeProps(omit(triggerProps, ['class']), part, { 'aria-label': triggerLabel(state.value) })"
            :class="ui.trigger({ class: [props.ui?.trigger, triggerProps.class] })"
          />
        </template>
      </DatePickerTrigger>
    </span>

    <DatePickerContent v-bind="contentProps" :aria-label="t(range ? 'datePicker.triggerRange' : 'datePicker.trigger')">
      <div v-if="props.presets?.length" data-slot="date-picker-presets" :class="ui.presets({ class: props.ui?.presets })">
        <DatePickerPresetPart v-for="preset in props.presets" :key="preset.label" :value="preset.value">
          <template #render="{ props: part, state: presetState }">
            <UButton
              :label="preset.label"
              :size="size"
              color="neutral"
              :variant="presetState.selected ? 'soft' : 'ghost'"
              data-slot="date-picker-preset"
              v-bind="part"
              :class="ui.preset({ class: props.ui?.preset })"
            />
          </template>
        </DatePickerPresetPart>
      </div>

      <UCalendar :size="size" :color="color" data-slot="date-picker-calendar" v-bind="props.calendar" :class="ui.calendar({ class: [props.ui?.calendar, props.calendar?.class] })">
        <template v-if="!!slots.heading" #heading="heading">
          <slot name="heading" v-bind="heading" />
        </template>
        <template v-if="!!slots.weekday" #weekday="weekday">
          <slot name="weekday" v-bind="weekday" />
        </template>
        <template v-if="!!slots.day" #day="day">
          <slot name="day" v-bind="day" />
        </template>
      </UCalendar>
    </DatePickerContent>
  </DatePickerRoot>
</template>
