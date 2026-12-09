import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    item: 'inline-block cursor-pointer select-none rounded-sm has-focus-visible:outline-(length:--ui-focus-width) transition outline-accent-focus not-data-disabled:not-data-readonly:hover:scale-110 data-readonly:cursor-default data-disabled:cursor-not-allowed',
    indicator: 'absolute inset-y-0 inset-s-0 overflow-hidden text-accent w-[calc(var(--rating-fill)*100%)] pointer-events-none',
    icon: 'block',
    emptyIcon: 'block size-full text-muted pointer-events-none'
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'inline-flex items-center gap-0.5'
      },
      vertical: {
        root: 'inline-flex flex-col items-center gap-0.5'
      }
    },
    size: {
      xs: {
        item: 'size-3',
        icon: 'size-3'
      },
      sm: {
        item: 'size-4',
        icon: 'size-4'
      },
      md: {
        item: 'size-5',
        icon: 'size-5'
      },
      lg: {
        item: 'size-6',
        icon: 'size-6'
      },
      xl: {
        item: 'size-7',
        icon: 'size-7'
      }
    },
    color: colorVariant({ root: '' }),
    disabled: {
      true: {
        root: 'opacity-(--ui-disabled-opacity) cursor-not-allowed'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    size: 'md',
    orientation: 'horizontal'
  }
})
