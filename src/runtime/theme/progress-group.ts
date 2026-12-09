import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'gap-2',
    track: 'flex overflow-hidden rounded-full bg-border-strong',
    meter: 'duration-200 ease-out motion-reduce:transition-none',
    status: 'flex text-faint duration-200 ease-out motion-reduce:transition-none',
    list: 'flex flex-col gap-1',
    item: 'flex items-center gap-1.5 min-w-0',
    itemLeadingIcon: 'shrink-0',
    itemLeadingDot: 'shrink-0 rounded-full',
    itemLabel: 'truncate',
    itemTrailing: 'ms-auto shrink-0 text-faint'
  },
  variants: {
    color: colorVariant({ meter: 'bg-accent', itemLeadingIcon: 'text-accent', itemLeadingDot: 'bg-accent' }),
    size: {
      xs: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xs)]',
        status: 'text-xs',
        list: 'text-xs',
        itemLeadingIcon: 'size-3',
        itemLeadingDot: 'size-1.5'
      },
      sm: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-sm)]',
        status: 'text-sm',
        list: 'text-sm',
        itemLeadingIcon: 'size-4',
        itemLeadingDot: 'size-2'
      },
      md: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-md)]',
        status: 'text-sm',
        list: 'text-sm',
        itemLeadingIcon: 'size-4',
        itemLeadingDot: 'size-2'
      },
      lg: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-lg)]',
        status: 'text-sm',
        list: 'text-sm',
        itemLeadingIcon: 'size-4',
        itemLeadingDot: 'size-2'
      },
      xl: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xl)]',
        status: 'text-base',
        list: 'text-base',
        itemLeadingIcon: 'size-5',
        itemLeadingDot: 'size-2.5'
      }
    },
    orientation: {
      horizontal: {
        root: 'w-full flex flex-col',
        track: 'w-full h-(--ui-control-thickness) flex-row',
        meter: 'h-full w-(--meter-value) transition-[width]',
        status: 'flex-row items-center justify-end w-(--percent) min-w-fit transition-[width]'
      },
      vertical: {
        root: 'h-full flex flex-row',
        track: 'h-full w-(--ui-control-thickness) flex-col',
        meter: 'w-full h-(--meter-value) transition-[height]',
        status: 'flex-col justify-end h-(--percent) min-h-fit transition-[height]'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    size: 'md'
  }
})
