import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative flex flex-col items-center justify-center gap-4 rounded-lg p-4 sm:p-6 lg:p-8 min-w-0',
    header: 'flex flex-col items-center gap-2 max-w-sm text-center',
    avatar: 'shrink-0 mb-2',
    title: 'text-strong text-pretty font-heading font-(--ui-font-weight-heading,--theme(--font-weight-medium))',
    description: 'text-balance text-center',
    body: 'flex flex-col items-center gap-4 max-w-sm',
    actions: 'flex flex-wrap justify-center gap-2 shrink-0',
    footer: 'flex flex-col items-center gap-2 max-w-sm'
  },
  variants: {
    size: {
      xs: {
        avatar: 'size-8 text-base',
        title: 'text-sm',
        description: 'text-xs'
      },
      sm: {
        avatar: 'size-9 text-lg',
        title: 'text-sm',
        description: 'text-xs'
      },
      md: {
        avatar: 'size-10 text-xl',
        title: 'text-base',
        description: 'text-sm'
      },
      lg: {
        avatar: 'size-11 text-[1.375rem]',
        title: 'text-base',
        description: 'text-sm'
      },
      xl: {
        avatar: 'size-12 text-2xl',
        title: 'text-lg',
        description: 'text-base'
      }
    },
    variant: {
      solid: {
        root: 'bg-neutral text-contrast',
        title: 'text-contrast',
        description: 'text-faint'
      },
      outline: {
        root: 'bg-default ring ring-default',
        description: 'text-muted'
      },
      soft: {
        root: 'bg-tint',
        description: 'text-default'
      },
      subtle: {
        root: 'bg-tint ring ring-default',
        description: 'text-default'
      },
      naked: {
        description: 'text-muted'
      }
    },
    loading: {
      true: {
        avatar: '*:data-[slot=avatar-icon]:animate-spin'
      }
    }
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md'
  }
})
