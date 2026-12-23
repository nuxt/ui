import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'inline-flex items-center justify-center px-1 rounded-sm font-medium font-sans uppercase'
  },
  variants: {
    color: colorVariant({ root: '' }),
    variant: {
      solid: {
        root: 'text-accent-contrast bg-accent'
      },
      outline: {
        root: 'ring ring-inset ring-accent-strong text-accent-default bg-default'
      },
      soft: {
        root: 'text-accent-default bg-accent-soft'
      },
      subtle: {
        root: 'text-accent-default ring ring-inset ring-accent-strong bg-accent-soft'
      }
    },
    size: {
      xs: { root: 'h-3.5 min-w-3.5 text-[0.5625rem]' },
      sm: { root: 'h-4 min-w-4 text-[0.625rem]' },
      md: { root: 'h-5 min-w-5 text-[0.6875rem]' },
      lg: { root: 'h-6 min-w-6 text-[0.75rem]' },
      xl: { root: 'h-7 min-w-7 text-[0.8125rem]' }
    }
  },
  defaultVariants: {
    variant: 'outline',
    color: 'neutral',
    size: 'md'
  }
})
