import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    // The label and the value share a row above the track
    root: 'w-full grid grid-cols-[1fr_auto] items-center gap-2',
    label: 'min-w-0 truncate text-default font-medium',
    value: 'col-start-2 text-muted tabular-nums',
    track: 'col-span-full relative w-full h-(--ui-control-thickness) overflow-hidden rounded-xs bg-border-strong',
    // UI SDK sets the width of the indicator inline, from the value
    indicator: 'h-full rounded-xs bg-accent transition-[width] duration-200 ease-out motion-reduce:transition-none'
  },
  variants: {
    color: colorVariant({ root: '' }),
    size: {
      xs: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xs)]',
        label: 'text-xs',
        value: 'text-xs'
      },
      sm: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-sm)]',
        label: 'text-sm',
        value: 'text-sm'
      },
      md: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-md)]',
        label: 'text-sm',
        value: 'text-sm'
      },
      lg: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-lg)]',
        label: 'text-sm',
        value: 'text-sm'
      },
      xl: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xl)]',
        label: 'text-base',
        value: 'text-base'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    size: 'md'
  }
})
