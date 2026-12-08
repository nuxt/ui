import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// `list` puts focus on the control, which is the click target there. `card` and `table`
// render the root as a label wrapping everything, so focus belongs on the card itself,
// as it does whenever the control is `sr-only`.
export const focusControl = 'outline-accent-focus focus-visible:outline-solid focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent'
export const focusCard = 'outline-accent-focus has-focus-visible:outline-(length:--ui-focus-width) not-has-disabled:has-focus-visible:border-accent has-focus-visible:z-[1]'

export default defineTheme({
  slots: {
    root: 'relative flex items-start',
    container: 'flex items-center',
    base: 'rounded-sm ring ring-inset ring-strong overflow-hidden focus-visible:outline-none',
    indicator: 'flex items-center justify-center size-full text-accent-contrast bg-accent',
    icon: 'shrink-0',
    wrapper: 'w-full',
    label: 'block font-medium text-default',
    description: 'text-muted'
  },
  variants: {
    color: colorVariant({ root: '' }),
    variant: {
      list: {
        root: ''
      },
      card: {
        root: `px-(--ui-control-px) py-(--ui-control-py) border border-default rounded-lg hover:not-has-disabled:not-has-aria-disabled:not-has-focus-visible:not-has-data-[state=checked]:bg-tint transition-colors ${focusCard} has-data-[state=checked]:border-accent-strong has-data-[state=checked]:bg-accent-soft`
      }
    },
    indicator: {
      start: {
        root: 'flex-row',
        wrapper: 'ms-2'
      },
      end: {
        root: 'flex-row-reverse',
        wrapper: 'me-2'
      },
      hidden: {
        base: 'sr-only',
        wrapper: 'flex flex-col items-center gap-1 text-center'
      }
    },
    // The label and the description wrap, so they read the reading line of the size
    size: {
      xs: {
        root: '[--ui-control-box:var(--ui-control-box-xs)] [--ui-control-px:--spacing(2.5)] [--ui-control-py:--spacing(2.5)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        base: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-xs--leading)',
        wrapper: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)'
      },
      sm: {
        root: '[--ui-control-box:var(--ui-control-box-sm)] [--ui-control-px:--spacing(3)] [--ui-control-py:--spacing(3)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        base: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-sm--leading)',
        wrapper: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)'
      },
      md: {
        root: '[--ui-control-box:var(--ui-control-box-md)] [--ui-control-px:--spacing(3.5)] [--ui-control-py:--spacing(3.5)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        base: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-md--leading)',
        wrapper: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)'
      },
      lg: {
        root: '[--ui-control-box:var(--ui-control-box-lg)] [--ui-control-px:--spacing(4)] [--ui-control-py:--spacing(4)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        base: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-lg--leading)',
        wrapper: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)'
      },
      xl: {
        root: '[--ui-control-box:var(--ui-control-box-xl)] [--ui-control-px:--spacing(4.5)] [--ui-control-py:--spacing(4.5)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        base: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-xl--leading)',
        wrapper: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)'
      }
    },
    required: {
      true: {
        label: `after:content-['*'] after:ms-0.5 after:text-error`
      }
    },
    disabled: {
      true: {
        root: 'opacity-(--ui-disabled-opacity)',
        base: 'cursor-not-allowed',
        label: 'cursor-not-allowed',
        description: 'cursor-not-allowed'
      }
    },
    highlight: {
      true: {
        base: 'ring-accent'
      },
      false: ''
    },
    checked: {
      true: ''
    }
  },
  compoundVariants: [
    {
      indicator: 'hidden',
      class: {
        container: 'h-auto',
        icon: 'size-(--ui-control-box)'
      }
    },
    {
      variant: 'card',
      highlight: false,
      class: {
        root: 'hover:not-has-disabled:not-has-aria-disabled:not-has-focus-visible:not-has-data-[state=checked]:border-strong'
      }
    },
    {
      variant: 'list',
      indicator: ['start', 'end'],
      class: {
        base: focusControl
      }
    },
    {
      variant: 'list',
      indicator: 'hidden',
      class: {
        root: focusCard
      }
    },
    {
      variant: 'card',
      disabled: true,
      class: {
        root: 'cursor-not-allowed'
      }
    },
    {
      indicator: 'hidden',
      highlight: true,
      class: {
        root: 'not-has-disabled:not-has-aria-disabled:border-accent not-has-disabled:not-has-aria-disabled:has-data-[state=checked]:border-accent'
      }
    }
  ],
  defaultVariants: {
    highlight: false,
    size: 'md',
    color: 'primary',
    variant: 'list',
    indicator: 'start'
  }
})
