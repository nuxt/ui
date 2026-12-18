import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import type { ComponentRule, PropRule } from '../components'
import { localeMessages, migrateComponents, migrateExposed } from '../components'
import { importsFrom } from '../imports'
import { propertyNode } from '../config'

const SECTION = 'calendar-dateinput-and-timeinput'

const remove = (names: string[]) => Object.fromEntries(names.map(name => [name, { remove: true } satisfies PropRule]))

const SHARED: Record<string, PropRule> = {
  readonly: { to: 'readOnly' },
  minValue: { to: 'min' },
  maxValue: { to: 'max' },
  isDateUnavailable: { to: 'unavailable' },
  ...remove(['hideTimeZone', 'step', 'initialFocus', 'dir', 'as'])
}

const INPUTS: ComponentRule = {
  props: {
    ...SHARED,
    range: { report: 'the range mode is removed, use two inputs or a DatePicker with `mode="range"`' },
    ...remove(['separatorIcon', 'placeholder', 'defaultPlaceholder', 'stepSnapping', 'isTimeUnavailable'])
  }
}

const RULES: Record<string, ComponentRule> = {
  Calendar: {
    props: {
      ...SHARED,
      range: { replace: { '': 'mode="range"', ':false': '' }, otherwise: 'it is `mode="range"` now' },
      multiple: { replace: { '': 'mode="multiple"', ':false': '' }, otherwise: 'it is `mode="multiple"` now' },
      numberOfMonths: { to: 'months' },
      pagedNavigation: { replace: { '': 'page-by="page"', ':false': '' }, otherwise: 'it is `page-by="page"` now' },
      isDateDisabled: { to: 'unavailable' },
      preventDeselect: { report: 'it is `deselectable` now, with the opposite value' },
      maximumDays: { to: 'maxDays' },
      placeholder: { to: 'month' },
      defaultPlaceholder: { to: 'defaultMonth' },
      type: { report: 'the month and year views are removed, `month-select` and `year-select` add native selects' },
      ...remove(['viewControl', 'yearsPerPage', 'fixedDate', 'nextPage', 'prevPage', 'allowNonContiguousRanges', 'isDateHighlightable', 'isMonthDisabled', 'isMonthUnavailable', 'isYearDisabled', 'isYearUnavailable', 'disableDaysOutsideCurrentView'])
    },
    events: { 'update:startValue': { report: 'removed, read the range from `update:model-value`' } },
    templateSlots: { 'week-day': 'weekday', 'weekDay': 'weekday' },
    templateSlotReports: { 'month-cell': 'removed with the month view', 'year-cell': 'removed with the year view' },
    slots: { headingLabel: 'heading', gridWeekDaysRow: 'weekdays', gridRow: 'week', headCell: 'weekday', cell: 'day', cellTrigger: 'day', headCellWeek: 'weekNumber', cellWeek: 'weekNumber' },
    slotReports: { gridBody: 'removed, style `week` or `grid`' }
  },
  InputDate: INPUTS,
  InputTime: INPUTS
}

/** Calendar, DateInput and TimeInput props and slots. ISO strings replace `@internationalized/date` values: each import is reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
  migrateExposed(ctx, SECTION, ['InputDate', 'InputTime'], { inputsRef: { report: 'DateInput and TimeInput expose `controller` now' } })

  for (const statement of importsFrom(ctx, '@internationalized/date')) {
    report(ctx, SECTION, statement.start, 'Calendar, DateInput and TimeInput values are ISO strings now, like `\'2022-01-10\'`, `\'14:30\'` and `null` when empty')
  }
  for (const messages of localeMessages(ctx)) {
    for (const [namespace, key] of [['calendar', 'label'], ['inputDate', undefined], ['inputTime', undefined]] as const) {
      const property = propertyNode(messages, namespace)
      const target = key ? propertyNode(property?.value, key) : property
      if (target) report(ctx, SECTION, target.start, `\`${namespace}${key ? `.${key}` : ''}\` is removed from the locale messages`)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
