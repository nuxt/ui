import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative',
    control: 'relative flex items-center select-none touch-none',
    track: 'relative bg-border-strong rounded-xs grow',
    indicator: 'rounded-xs bg-accent',
    // The formatted value, next to a label
    value: 'text-sm text-muted tabular-nums',
    thumb: 'size-(--ui-control-box) rounded-lg bg-white ring ring-black/10 shadow-md transition-shadow duration-200 ease-out motion-reduce:transition-none not-has-focus-visible:not-data-disabled:hover:ring-(length:--ui-focus-width) not-has-focus-visible:not-data-disabled:hover:ring-accent-focus outline-accent-focus has-focus-visible:outline-(length:--ui-focus-width)'
  },
  variants: {
    color: colorVariant({ root: '' }),
    size: {
      xs: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xs)] [--ui-control-box:var(--ui-control-box-xs)]'
      },
      sm: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-sm)] [--ui-control-box:var(--ui-control-box-sm)]'
      },
      md: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-md)] [--ui-control-box:var(--ui-control-box-md)]'
      },
      lg: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-lg)] [--ui-control-box:var(--ui-control-box-lg)]'
      },
      xl: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xl)] [--ui-control-box:var(--ui-control-box-xl)]'
      }
    },
    orientation: {
      horizontal: {
        root: 'w-full',
        control: 'w-full h-(--ui-control-box)',
        track: 'h-(--ui-control-thickness)'
      },
      vertical: {
        root: 'h-full',
        control: 'flex-col h-full w-(--ui-control-box)',
        track: 'w-(--ui-control-thickness)'
      }
    },
    disabled: {
      true: {
        root: 'opacity-(--ui-disabled-opacity) cursor-not-allowed'
      }
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'primary',
    orientation: 'horizontal'
  }
})
