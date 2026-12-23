import type { Component, InjectionKey, PropType } from 'vue'
import { computed, defineComponent, h, inject, mergeProps, provide, ref, watch } from 'vue'
import type { ChangeDetails } from '@ui-sdk/core'
import { datePicker } from '@ui-sdk/core/date-picker'
import type { DatePickerController, DatePickerMonthChangeReason } from '@ui-sdk/vue/date-picker'
import { DatePicker as Root, DatePickerInput as Input, DatePickerTrigger as Trigger, DatePickerClear as Clear, DatePickerContent as Content, DatePickerPreset as Preset, DatePickerHint as Hint, createDatePickerController } from '@ui-sdk/vue/date-picker'
import theme from '../theme/date-picker'
import calendarTheme from '../theme/calendar'
import UButton from '../components/Button.vue'
import UCalendar, { calendarPickerKey } from '../components/Calendar.vue'
import { useComponentOverrides, useComponentProps, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts, usePartClasses } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'
import { tv } from '../utils/tv'
import { useCalendarParts } from './calendar'

// The trigger and the clear button: a neutral ghost button of the picker's size with its icon, named for screen readers unless it has a label
function iconButtonDefaults(button: 'trigger' | 'clear'): ButtonDefaults {
  return (slots, attrs, variants) => {
    const { t } = useLocale()
    const appConfig = useThemeConfig()

    return () => ({
      color: 'neutral',
      variant: 'ghost',
      size: variants().size,
      ...(slots.default || attrs.label
        ? {}
        : button === 'trigger'
          ? { 'icon': appConfig.ui.icons.calendar, 'aria-label': t(variants().mode === 'range' ? 'datePicker.triggerRange' : 'datePicker.trigger') }
          : { 'icon': appConfig.ui.icons.close, 'aria-label': t('datePicker.clear') })
    })
  }
}

// A preset: a neutral ghost button of the picker's size, soft while its value is the one selected
const presetDefaults: ButtonDefaults = (_slots, _attrs, variants) => state => ({ color: 'neutral', variant: state.selected ? 'soft' : 'ghost', size: variants().size })

type Parts = StyledParts<typeof theme, 'datePicker', {
  root: typeof Root
  input: typeof Input
  trigger: typeof Trigger
  clear: typeof Clear
  content: typeof Content
  preset: typeof Preset
  hint: [typeof Hint, 'hint']
}, {
  leading: 'span'
  trailing: 'span'
  presets: 'div'
}, never, {
  trigger: typeof UButton
  clear: typeof UButton
  preset: typeof UButton
}>

// What the content reads of the root: its variants, as the root resolves them, and its `ui`
const scopeKey: InjectionKey<{ values: () => Record<string, any>, own: () => Record<string, any> | undefined }> = Symbol('nuxt-ui.date-picker-parts')
const variantNames = Object.keys(theme.variants)

// The variants of the Field and the ButtonGroup around the root, which the content also reads for its calendar
const variants: typeof fieldVariants = (props, resolved) => {
  const around = fieldVariants(props, resolved)
  provide(scopeKey, {
    values: () => ({ ...Object.fromEntries(variantNames.map(variant => [variant, resolved[variant]])), ...around() }),
    own: () => resolved.ui
  })
  return around
}

const parts: Parts = styledParts('datePicker', theme, {
  root: Root,
  input: Input,
  trigger: Trigger,
  clear: Clear,
  content: Content,
  preset: Preset,
  hint: [Hint, 'hint']
}, {
  leading: 'span',
  trailing: 'span',
  presets: 'div'
}, {
  variants,
  buttons: {
    trigger: [UButton, iconButtonDefaults('trigger')],
    clear: [UButton, iconButtonDefaults('clear')],
    preset: [UButton, presetDefaults]
  },
  primitives: [datePicker]
})

// The root gives the calendar in the content the picker's month, its bounds and a way to turn it, like UDatePicker
const DatePickerRoot = defineComponent({
  name: 'DatePicker',
  inheritAttrs: false,
  props: {
    controller: Object as PropType<DatePickerController>,
    month: String,
    defaultMonth: String,
    months: Number,
    min: String,
    max: String,
    disabled: { type: Boolean, default: undefined }
  },
  setup(props, { attrs, slots }) {
    // The caller's controller or our own, to turn the months from the year controls of a UCalendar
    const controller = props.controller ?? createDatePickerController()

    // The month shown, which the content renders with
    const month = ref(props.month ?? props.defaultMonth)
    watch(() => props.month, (value) => {
      if (value) {
        month.value = value
      }
    })

    provide(calendarPickerKey, {
      month: () => month.value || controller.getMonth(),
      disabled: () => !!props.disabled,
      months: () => props.months ?? 1,
      min: () => props.min,
      max: () => props.max,
      setMonth: (value, options) => controller.setMonth(value, options)
    })

    function onMonthChange(value: string, details: ChangeDetails<DatePickerMonthChangeReason>) {
      if (!details.canceled) {
        month.value = value
      }
    }

    return () => {
      const given = Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined))
      return h(parts.root as Component, mergeProps(attrs, given, { controller, onMonthChange }), slots)
    }
  }
}) as unknown as Parts['root']

type ThemeSlots = Record<string, (props?: Record<string, unknown>) => string>

const calendarVariants = Object.keys(calendarTheme.variants)
// The slots of the parts in the content: the picker's, then the calendar's, whose parts render on the picker's calendar
const contentSlots = ['input', 'trigger', 'clear', 'content', 'preset', 'hint', 'previous', 'next', 'heading', 'monthSelect', 'yearSelect', 'grid', 'weekday', 'day']

// The content gives the parts of `@nuxt/ui/calendar` in it the classes of the Calendar theme, at the picker's size and color. Empty, it renders a UCalendar
const DatePickerContentPart = defineComponent({
  name: 'DatePickerContent',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    // Under UI SDK's root, in a component of the app that gives the classes with `useDatePickerParts`, it is UI SDK's part as it is
    const scope = inject(scopeKey, undefined)
    if (!scope) {
      return () => h(Content as Component, attrs, slots)
    }

    const overrides = useComponentOverrides(config => config.datePicker)
    const calendarOverrides = useComponentOverrides(config => config.calendar)
    const calendar = useComponentProps('calendar', {} as { variant?: string }, calendarTheme)

    const ui = computed(() => tv(theme, overrides.value)(scope.values()) as unknown as ThemeSlots)
    const calendarUi = computed(() => tv(calendarTheme, calendarOverrides.value)({ size: scope.values().size, color: scope.values().color, variant: calendar.variant }) as unknown as ThemeSlots)

    // The steps are a Button of the picker's size, as in a UCalendar of the picker
    useCalendarParts(calendarUi, undefined, ['root'], () => ({ size: scope.values().size, color: scope.values().color }))
    usePartClasses([datePicker], () => ({ ...ui.value, ...calendarUi.value }), scope.own, { variants: [...variantNames, ...calendarVariants], only: contentSlots })

    return () => {
      const own = scope.own()

      return h(Content as Component, { ...attrs, class: slots.default ? calendarUi.value.root!({ class: attrs.class }) : attrs.class }, {
        ...slots,
        default: (state: unknown) => slots.default
          ? slots.default(state)
          : h(UCalendar, { 'size': scope.values().size, 'color': scope.values().color, 'data-slot': 'date-picker-calendar', 'class': ui.value.calendar!({ class: own?.calendar }) })
      })
    }
  }
}) as unknown as Parts['content']

/**
 * The parts of DatePicker with the classes of its theme, to arrange its DOM yourself.
 * `DatePicker` is UI SDK's root, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `loading`, `mode`), `ui` and `class`. Like `UDatePicker`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * `DatePickerTrigger`, `DatePickerClear` and `DatePickerPreset` are a Button and take its props.
 * In `DatePickerContent`, render a `UCalendar` or the parts of `@nuxt/ui/calendar`: they read the picker's calendar,
 * and the parts take the classes of the Calendar theme at the picker's size and color. Empty, it renders a `UCalendar`.
 */
export const DatePicker: Parts['root'] = DatePickerRoot
export const DatePickerInput: Parts['input'] = parts.input
export const DatePickerTrigger: Parts['trigger'] = parts.trigger
export const DatePickerClear: Parts['clear'] = parts.clear
export const DatePickerContent: Parts['content'] = DatePickerContentPart
export const DatePickerPreset: Parts['preset'] = parts.preset
export const DatePickerHint: Parts['hint'] = parts.hint
export const DatePickerLeading: Parts['leading'] = parts.leading
export const DatePickerTrailing: Parts['trailing'] = parts.trailing
export const DatePickerPresets: Parts['presets'] = parts.presets

/** Gives the parts below the calling component the classes of the DatePicker theme, for a component of your own around them. */
export const useDatePickerParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Input: typeof Input
  Trigger: typeof Trigger
  Clear: typeof Clear
  Content: typeof Content
  Preset: typeof Preset
  Hint: typeof Hint
} = { Root, Input, Trigger, Clear, Content, Preset, Hint }
