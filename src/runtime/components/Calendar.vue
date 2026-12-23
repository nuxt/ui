<script lang="ts">
import type { InjectionKey, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CalendarOptions, CalendarMode, CalendarValueChangeReason, CalendarMonthChangeReason, CalendarFocusedChangeReason, CalendarAnchorChangeReason, CalendarDayState, CalendarWeekdayState, CalendarHeadingState } from '@ui-sdk/vue/calendar'
import theme from '../theme/calendar'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Calendar = ComponentConfig<typeof theme, AppConfig, 'calendar'>

export type { CalendarMode, CalendarValue, CalendarValueChangeReason, CalendarMonthChangeReason, CalendarFocusedChangeReason, CalendarAnchorChangeReason, CalendarChangeOptions, CalendarState, CalendarDayState, CalendarGridState, CalendarHeadingState, CalendarSelectState, CalendarStepState, CalendarWeekdayState, CalendarGridCell, CalendarSelectOption, ISOMonth } from '@ui-sdk/vue/calendar'

/** The value for a mode: an ISO date or `null`, a sorted list of them, or `[start, end]` or `null`. */
export type CalendarModelValue<M extends CalendarMode = 'single'> = M extends 'multiple'
  ? string[]
  : M extends 'range'
    ? [string, string] | null
    : string | null

export interface CalendarProps<M extends CalendarMode = 'single'> extends Omit<CalendarOptions, 'mode' | 'value' | 'defaultValue' | 'onValueChange' | 'onMonthChange' | 'onFocusedChange' | 'onAnchorChange'> {
  /**
   * How many dates it selects: one, any number, or a range from a start to an end.
   * @defaultValue 'single'
   */
  mode?: M
  /** The selected value: an ISO date like `'2026-10-16'` for `single`, a list for `multiple`, `[start, end]` for `range`, or `null`. Can be bound with `v-model`. */
  modelValue?: CalendarModelValue<M>
  /** The value it starts with, when uncontrolled. */
  defaultValue?: CalendarModelValue<M>
  /**
   * Whether the days of the months before and after show at the edges.
   * @defaultValue true
   */
  showOutsideDays?: boolean
  /**
   * The icon to use for the next year control.
   * It flips in right-to-left text.
   * @defaultValue appConfig.ui.icons.chevronDoubleRight
   * @IconifyIcon
   */
  nextYearIcon?: IconProps['name']
  /**
   * Configure the next year button.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   */
  nextYear?: Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon to use for the next month control.
   * It flips in right-to-left text.
   * @defaultValue appConfig.ui.icons.chevronRight
   * @IconifyIcon
   */
  nextMonthIcon?: IconProps['name']
  /**
   * Configure the next month button.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   */
  nextMonth?: Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon to use for the previous year control.
   * It flips in right-to-left text.
   * @defaultValue appConfig.ui.icons.chevronDoubleLeft
   * @IconifyIcon
   */
  prevYearIcon?: IconProps['name']
  /**
   * Configure the prev year button.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   */
  prevYear?: Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon to use for the previous month control.
   * It flips in right-to-left text.
   * @defaultValue appConfig.ui.icons.chevronLeft
   * @IconifyIcon
   */
  prevMonthIcon?: IconProps['name']
  /**
   * Configure the prev month button.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   */
  prevMonth?: Omit<ButtonProps, LinkPropsKeys>
  /**
   * Show the previous and next month buttons.
   * @defaultValue true
   */
  monthControls?: boolean
  /**
   * Show the previous and next year buttons.
   * @defaultValue true
   */
  yearControls?: boolean
  /** Show a select of the months in place of the heading, to jump to a month. */
  monthSelect?: boolean
  /** Show a select of the years in place of the heading, to jump to a year. The years run from `min` to `max`, or ten years either side without them. */
  yearSelect?: boolean
  /** Show the ISO week number at the start of each week. */
  weekNumbers?: boolean
  /**
   * @defaultValue 'primary'
   */
  color?: Calendar['variants']['color']
  /**
   * @defaultValue 'solid'
   */
  variant?: Calendar['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Calendar['variants']['size']
  class?: any
  ui?: Calendar['slots']
}

export interface CalendarEmits<M extends CalendarMode = 'single'> {
  'update:modelValue': [value: CalendarModelValue<M>]
  'update:month': [month: string]
  /** Runs before `update:modelValue`. `details.reason` says why, and `details.cancel()` keeps the value. */
  'valueChange': [value: CalendarModelValue<M>, details: ChangeDetails<CalendarValueChangeReason>]
  /** Runs before `update:month`. `details.cancel()` keeps the months shown. */
  'monthChange': [month: string, details: ChangeDetails<CalendarMonthChangeReason>]
  /** Runs before keys, a press or `focus()` move focus to another day. */
  'focusedChange': [date: string, details: ChangeDetails<CalendarFocusedChangeReason>]
  /** Runs before a press starts a range, or ends it or Escape drops it, with `null`. */
  'anchorChange': [anchor: string | null, details: ChangeDetails<CalendarAnchorChangeReason>]
}

/**
 * What a DatePicker gives the Calendar in its content. The Calendar then renders its parts in a `div`
 * and they read the picker's calendar: its value, its months and its bounds are the picker's.
 * @internal
 */
export interface CalendarPickerContext {
  month: () => string | undefined
  disabled: () => boolean
  months: () => number
  min: () => string | undefined
  max: () => string | undefined
  setMonth: (month: string, options: { reason: 'previous-press' | 'next-press', event: Event }) => void
}

/** @internal */
export const calendarPickerKey: InjectionKey<CalendarPickerContext> = Symbol('nuxt-ui.calendar-picker')

export interface CalendarSlots {
  heading?(props: CalendarHeadingState): VNode[]
  day?(props: CalendarDayState): VNode[]
  weekday?(props: CalendarWeekdayState): VNode[]
}
</script>

<script setup lang="ts" generic="M extends CalendarMode = 'single'">
import { computed, inject, mergeProps } from 'vue'
import { addYears } from '@ui-sdk/core/date'
import { createCalendarController, Calendar as CalendarRoot, CalendarPrevious, CalendarNext, CalendarHeading, CalendarMonthSelect, CalendarYearSelect, CalendarGrid, CalendarWeekday, CalendarDay } from '@ui-sdk/vue/calendar'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { omit } from '../utils'
import { tv } from '../utils/tv'
import { datePicker } from '@ui-sdk/core/date-picker'
import { usePartClasses } from '../utils/parts'
import { useCalendarParts } from '../parts/calendar'
import UButton from './Button.vue'

const _props = withDefaults(defineProps<CalendarProps<M>>(), {
  showOutsideDays: true,
  monthControls: true,
  yearControls: true
})
const emits = defineEmits<CalendarEmits<M>>()
const slots = defineSlots<CalendarSlots>()

const props = useComponentProps<CalendarProps<M>>('calendar', _props, theme)

const { t, code } = useLocale()
const prefix = usePrefix()
const appConfig = useThemeConfig() as Calendar['AppConfig']
const overrides = useComponentOverrides((ui: Calendar['AppConfig']['ui']) => ui.calendar)

const rootProps = useForwardProps(props, ['mode', 'modelValue', 'defaultValue', 'month', 'defaultMonth', 'min', 'max', 'unavailable', 'disabled', 'readOnly', 'deselectable', 'months', 'pageBy', 'weekStartsOn', 'weekdayFormat', 'monthFormat', 'fixedWeeks', 'showOutsideDays', 'today', 'timeZone', 'minDays', 'maxDays', 'allowUnavailable', 'debug'], emits)

// The caller's controller or our own, exposed to drive the calendar from a template ref
const ownController = createCalendarController()
const controller = computed(() => props.controller ?? ownController)

// In the content of a DatePicker, the parts read the picker's calendar and this one has no root of its own
const picker = inject(calendarPickerKey, null)

const months = computed(() => picker ? picker.months() : (props.months ?? 1))

// The month and the disabled state of the root, or of the picker
function stateOf(scope?: { state: { month: string, disabled: boolean } }) {
  return picker ? { month: picker.month() ?? '', disabled: picker.disabled() } : scope!.state
}

// eslint-disable-next-line vue/no-dupe-keys
const nextYearIcon = computed(() => props.nextYearIcon || appConfig.ui.icons.chevronDoubleRight)
// eslint-disable-next-line vue/no-dupe-keys
const nextMonthIcon = computed(() => props.nextMonthIcon || appConfig.ui.icons.chevronRight)
// eslint-disable-next-line vue/no-dupe-keys
const prevYearIcon = computed(() => props.prevYearIcon || appConfig.ui.icons.chevronDoubleLeft)
// eslint-disable-next-line vue/no-dupe-keys
const prevMonthIcon = computed(() => props.prevMonthIcon || appConfig.ui.icons.chevronLeft)

const selects = computed(() => !!props.monthSelect || !!props.yearSelect)

// A year away from the first month shown, held to the months of `min` and `max`
function yearFrom(month: string, sign: -1 | 1) {
  const target = addYears(`${month}-01`, sign).slice(0, 7)
  const bound = (sign < 0 ? (picker ? picker.min() : props.min) : (picker ? picker.max() : props.max))?.slice(0, 7)
  return !bound ? target : sign < 0 ? (target < bound ? bound : target) : (target > bound ? bound : target)
}

function stepYear(month: string, sign: -1 | 1, event: MouseEvent) {
  const options = { reason: sign < 0 ? 'previous-press' as const : 'next-press' as const, event }
  if (picker) {
    picker.setMonth(yearFrom(month, sign), options)
  } else {
    controller.value.setMonth(yearFrom(month, sign), options)
  }
}

// The ISO week of the Thursday of a week, which names the week whatever day it starts on
function weekNumber(dates: string[], weekdays: number[]) {
  const date = new Date(`${dates[weekdays.indexOf(4)]}T00:00:00Z`)
  const day = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - day)
  const start = Date.UTC(date.getUTCFullYear(), 0, 1)
  return Math.ceil(((date.getTime() - start) / 86400000 + 1) / 7)
}

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  size: props.size,
  variant: props.variant
}))

// The parts take the classes of their theme slot from here
useCalendarParts(ui, () => props.ui, ['root'])
// In a DatePicker, the parts belong to the picker's calendar
if (picker) {
  usePartClasses([datePicker], () => ui.value, () => props.ui, { bound: ['root'] })
}

defineExpose({
  /** The controller of the calendar: `getValue()`, `setValue(value)`, `getMonth()`, `setMonth(month)`, `previous()`, `next()` and `focus(date?)`. */
  controller
})
</script>

<template>
  <component
    :is="picker ? 'div' : CalendarRoot"
    v-slot="scope"
    data-slot="calendar"
    v-bind="picker ? { 'data-slot': 'calendar' } : { ...rootProps, locale: props.locale ?? code, controller }"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
  >
    <div data-slot="calendar-header" :class="ui.header({ class: props.ui?.header })">
      <UButton
        v-if="props.yearControls"
        :icon="prevYearIcon"
        :size="props.size"
        color="neutral"
        variant="ghost"
        :aria-label="t('calendar.prevYear')"
        :disabled="stateOf(scope).disabled || stateOf(scope).month === yearFrom(stateOf(scope).month, -1)"
        v-bind="props.prevYear"
        data-slot="calendar-prev-year"
        :class="ui.prevYear({ class: props.ui?.prevYear })"
        @click="stepYear(stateOf(scope).month, -1, $event)"
      />
      <CalendarPrevious v-if="props.monthControls" :class="props.prevMonth?.class">
        <template #render="{ props: part }">
          <UButton
            :icon="prevMonthIcon"
            :size="props.size"
            color="neutral"
            variant="ghost"
            v-bind="mergeProps(part, { 'aria-label': t('calendar.prevMonth') }, omit(props.prevMonth ?? {}, ['class']))"
          />
        </template>
      </CalendarPrevious>

      <CalendarHeading v-slot="{ state: heading }" :class="selects && prefix('sr-only')">
        <slot name="heading" :month="heading.month" :label="heading.label">
          {{ heading.label }}
        </slot>
      </CalendarHeading>

      <div v-if="selects" data-slot="calendar-selects" :class="ui.selects({ class: props.ui?.selects })">
        <CalendarMonthSelect v-if="props.monthSelect" :aria-label="t('calendar.monthPicker')" />
        <CalendarYearSelect v-if="props.yearSelect" :aria-label="t('calendar.yearPicker')" />
      </div>

      <CalendarNext v-if="props.monthControls" :class="props.nextMonth?.class">
        <template #render="{ props: part }">
          <UButton
            :icon="nextMonthIcon"
            :size="props.size"
            color="neutral"
            variant="ghost"
            v-bind="mergeProps(part, { 'aria-label': t('calendar.nextMonth') }, omit(props.nextMonth ?? {}, ['class']))"
          />
        </template>
      </CalendarNext>
      <UButton
        v-if="props.yearControls"
        :icon="nextYearIcon"
        :size="props.size"
        color="neutral"
        variant="ghost"
        :aria-label="t('calendar.nextYear')"
        :disabled="stateOf(scope).disabled || stateOf(scope).month === yearFrom(stateOf(scope).month, 1)"
        v-bind="props.nextYear"
        data-slot="calendar-next-year"
        :class="ui.nextYear({ class: props.ui?.nextYear })"
        @click="stepYear(stateOf(scope).month, 1, $event)"
      />
    </div>

    <div data-slot="calendar-body" :class="ui.body({ class: props.ui?.body })">
      <CalendarGrid
        v-for="offset in months"
        v-slot="{ state: grid }"
        :key="offset"
        :offset="offset - 1"
      >
        <thead>
          <tr role="row" data-slot="calendar-weekdays" :class="ui.weekdays({ class: props.ui?.weekdays })">
            <td v-if="props.weekNumbers" />
            <CalendarWeekday
              v-for="(weekday, index) in grid.weekdays"
              v-slot="{ state: column }"
              :key="weekday"
              :index="index"
            >
              <slot name="weekday" v-bind="{ weekday: column.weekday, label: column.label, name: column.name }">
                {{ column.label }}
              </slot>
            </CalendarWeekday>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="week in grid.weeks"
            :key="week[0]!.date"
            role="row"
            data-slot="calendar-week"
            :class="ui.week({ class: props.ui?.week })"
          >
            <th
              v-if="props.weekNumbers"
              scope="row"
              data-slot="calendar-week-number"
              :class="ui.weekNumber({ class: props.ui?.weekNumber })"
            >
              {{ weekNumber(week.map(cell => cell.date), grid.weekdays) }}
            </th>
            <template v-for="cell in week" :key="cell.date">
              <td v-if="cell.hidden" />
              <CalendarDay
                v-else-if="slots.day"
                v-slot="{ state: day }"
                :value="cell.date"
              >
                <slot
                  name="day"
                  :date="day.date"
                  :label="day.label"
                  :selected="day.selected"
                  :today="day.today"
                  :outside="day.outside"
                  :disabled="day.disabled"
                  :unavailable="day.unavailable"
                  :range-start="day.rangeStart"
                  :range-end="day.rangeEnd"
                  :in-range="day.inRange"
                />
              </CalendarDay>
              <CalendarDay v-else :value="cell.date" />
            </template>
          </tr>
        </tbody>
      </CalendarGrid>
    </div>
  </component>
</template>
