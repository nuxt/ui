import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'w-fit',
    // Ours: the row of Previous, the heading and Next
    header: 'flex items-center gap-1',
    heading: 'flex-1 min-w-0 truncate text-center font-medium',
    // The chevrons of the steps point the LTR way, mirrored in right-to-left text
    previous: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    next: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    // Ours: buttons that turn a year
    prevYear: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    nextYear: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    // Ours: holds the month and the year selects in place of the heading
    selects: 'flex-1 flex items-center justify-center gap-1',
    monthSelect: 'field-sizing-content appearance-none bg-transparent rounded-md px-1.5 py-0.5 font-medium text-center cursor-pointer hover:bg-soft focus-visible:outline-(length:--ui-focus-width) outline-accent-focus data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) transition-colors',
    yearSelect: 'field-sizing-content appearance-none bg-transparent rounded-md px-1.5 py-0.5 font-medium text-center cursor-pointer hover:bg-soft focus-visible:outline-(length:--ui-focus-width) outline-accent-focus data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) transition-colors',
    // Ours: the grids side by side
    body: 'flex flex-col items-start gap-4 pt-4 sm:flex-row',
    // A table, with a gap of 4px between the days
    grid: 'border-separate border-spacing-1 -m-1 select-none',
    // The rows, which a table lays out
    weekdays: '',
    week: '',
    weekday: 'p-0 pb-1 font-normal text-accent',
    // Ours: the week number at the start of a week
    weekNumber: 'p-0 w-(--ui-control-size) text-center font-normal text-muted',
    day: 'p-0 size-(--ui-control-size) rounded-full text-center align-middle relative whitespace-nowrap cursor-pointer focus-visible:outline-(length:--ui-focus-width) outline-accent-focus data-outside:text-muted data-disabled:text-muted data-disabled:cursor-default data-unavailable:line-through data-unavailable:text-muted data-unavailable:cursor-not-allowed data-today:font-semibold data-today:not-data-selected:text-accent data-preview:not-data-range-start:bg-accent-tint data-preview:not-data-range-start:text-default hover:not-data-selected:not-data-disabled:bg-accent-tint transition'
  },
  variants: {
    color: colorVariant({ root: '' }),
    variant: {
      solid: {
        day: 'data-selected:bg-accent data-selected:text-accent-contrast'
      },
      outline: {
        day: 'data-selected:ring data-selected:ring-inset data-selected:ring-accent-strong data-selected:text-accent-default data-selected:bg-default data-selected:focus-visible:ring-accent'
      },
      soft: {
        day: 'data-selected:bg-accent-soft data-selected:text-accent-default'
      },
      subtle: {
        day: 'data-selected:bg-accent-soft data-selected:text-accent-default data-selected:ring data-selected:ring-inset data-selected:ring-accent-strong data-selected:focus-visible:ring-accent'
      }
    },
    // A day is as tall as a control of its size
    size: {
      xs: {
        root: '[--ui-control-size:calc(var(--ui-control-text-xs--line-height)+2*var(--ui-control-py-xs))]',
        heading: 'text-xs',
        monthSelect: 'text-xs',
        yearSelect: 'text-xs',
        day: 'text-xs',
        weekNumber: 'text-xs',
        weekday: 'text-[0.625rem]',
        body: 'gap-2 pt-2'
      },
      sm: {
        root: '[--ui-control-size:calc(var(--ui-control-text-sm--line-height)+2*var(--ui-control-py-sm))]',
        heading: 'text-xs',
        monthSelect: 'text-xs',
        yearSelect: 'text-xs',
        weekday: 'text-xs',
        weekNumber: 'text-xs',
        day: 'text-xs'
      },
      md: {
        root: '[--ui-control-size:calc(var(--ui-control-text-md--line-height)+2*var(--ui-control-py-md))]',
        heading: 'text-sm',
        monthSelect: 'text-sm',
        yearSelect: 'text-sm',
        weekday: 'text-xs',
        weekNumber: 'text-xs',
        day: 'text-sm'
      },
      lg: {
        root: '[--ui-control-size:calc(var(--ui-control-text-lg--line-height)+2*var(--ui-control-py-lg))]',
        heading: 'text-sm',
        monthSelect: 'text-sm',
        yearSelect: 'text-sm',
        weekday: 'text-xs',
        weekNumber: 'text-xs',
        day: 'text-sm'
      },
      xl: {
        root: '[--ui-control-size:calc(var(--ui-control-text-xl--line-height)+2*var(--ui-control-py-xl))]',
        heading: 'text-base',
        monthSelect: 'text-base',
        yearSelect: 'text-base',
        weekday: 'text-sm',
        weekNumber: 'text-sm',
        day: 'text-base'
      }
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'primary',
    variant: 'solid'
  }
})
