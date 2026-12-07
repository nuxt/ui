import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative flex items-center select-none touch-none',
    track: 'relative bg-border-strong overflow-hidden rounded-full grow',
    range: 'absolute rounded-full bg-accent',
    thumb: 'size-(--ui-control-box) rounded-full bg-white ring ring-black/10 shadow-md transition-shadow duration-200 ease-out motion-reduce:transition-none not-focus-visible:not-data-disabled:hover:ring-(length:--ui-focus-width) not-focus-visible:not-data-disabled:hover:ring-accent-focus outline-accent-focus focus-visible:outline-(length:--ui-focus-width)'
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
        root: 'w-full h-(--ui-control-box)',
        track: 'h-(--ui-control-thickness)',
        range: 'h-full'
      },
      vertical: {
        root: 'flex-col h-full w-(--ui-control-box)',
        track: 'w-(--ui-control-thickness)',
        range: 'w-full'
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
    color: 'primary'
  }
})
