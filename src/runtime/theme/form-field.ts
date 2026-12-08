import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    wrapper: '',
    labelWrapper: 'flex content-center items-center justify-between gap-1',
    label: 'block font-medium text-default',
    container: 'relative',
    description: 'text-muted',
    error: 'mt-2 text-error',
    hint: 'text-muted',
    help: 'mt-2 text-muted'
  },
  variants: {
    size: {
      xs: { root: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)' },
      sm: { root: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)' },
      md: { root: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)' },
      lg: { root: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)' },
      xl: { root: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)' }
    },
    required: {
      true: {
        label: `after:content-['*'] after:ms-0.5 after:text-error`
      }
    },
    disabled: {
      true: {
        label: 'cursor-not-allowed opacity-75',
        description: 'opacity-75',
        hint: 'opacity-75',
        help: 'opacity-75',
        error: 'opacity-75'
      }
    },
    orientation: {
      vertical: {
        container: 'mt-1'
      },
      horizontal: {
        root: 'flex justify-between place-items-baseline gap-2'
      }
    }
  },
  defaultVariants: {
    size: 'md'
  }
})
