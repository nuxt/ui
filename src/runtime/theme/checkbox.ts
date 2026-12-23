import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// `list` puts focus on the control, which is the click target there. `card` covers the
// whole card with its label, so focus belongs on the card itself, as it does whenever
// the control is `sr-only`.
export const focusControl = 'outline-accent-focus focus-visible:outline-solid focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent'
export const focusCard = 'outline-accent-focus has-focus-visible:outline-(length:--ui-focus-width) not-has-data-disabled:has-focus-visible:border-accent has-focus-visible:z-[1]'

// The label of a card stretches over the card, so a press anywhere toggles its control
export const coverCard = 'before:absolute before:inset-0'

export default defineTheme({
  slots: {
    // Dimmed when the field or the control in it is disabled, like a part given `disabled` alone
    field: 'relative flex items-start data-disabled:opacity-(--ui-disabled-opacity) has-data-disabled:opacity-(--ui-disabled-opacity) has-data-disabled:**:cursor-not-allowed',
    container: 'relative flex items-center',
    root: 'rounded-sm ring ring-inset ring-strong overflow-hidden focus-visible:outline-none data-disabled:cursor-not-allowed',
    // Hidden while unchecked when kept mounted, it fades and scales in and out
    indicator: 'flex items-center justify-center size-full text-accent-contrast bg-accent transition-[opacity,scale] duration-100 ease-out data-unchecked:opacity-0 data-starting-style:opacity-0 data-starting-style:scale-50 data-ending-style:opacity-0 data-ending-style:scale-50 motion-reduce:transition-none',
    icon: 'shrink-0',
    wrapper: 'w-full',
    label: 'block font-medium text-default data-disabled:cursor-not-allowed',
    description: 'text-muted data-disabled:cursor-not-allowed'
  },
  variants: {
    color: colorVariant({ field: '' }),
    variant: {
      list: {
        field: ''
      },
      card: {
        field: `data-disabled:cursor-not-allowed px-(--ui-control-px) py-(--ui-control-py) border border-default rounded-lg hover:not-has-data-disabled:not-has-focus-visible:not-has-data-checked:bg-tint transition-colors ${focusCard} has-data-checked:border-accent-strong has-data-checked:bg-accent-soft`,
        label: coverCard
      }
    },
    indicator: {
      start: {
        field: 'flex-row',
        wrapper: 'ms-2'
      },
      end: {
        field: 'flex-row-reverse',
        wrapper: 'me-2'
      },
      hidden: {
        root: 'sr-only',
        wrapper: 'flex flex-col items-center gap-1 text-center'
      }
    },
    // The label and the description wrap, so they read the reading line of the size
    size: {
      xs: {
        field: '[--ui-control-box:var(--ui-control-box-xs)] [--ui-control-px:--spacing(2.5)] [--ui-control-py:--spacing(2.5)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        root: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-xs--leading)',
        wrapper: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)'
      },
      sm: {
        field: '[--ui-control-box:var(--ui-control-box-sm)] [--ui-control-px:--spacing(3)] [--ui-control-py:--spacing(3)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        root: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-sm--leading)',
        wrapper: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)'
      },
      md: {
        field: '[--ui-control-box:var(--ui-control-box-md)] [--ui-control-px:--spacing(3.5)] [--ui-control-py:--spacing(3.5)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        root: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-md--leading)',
        wrapper: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)'
      },
      lg: {
        field: '[--ui-control-box:var(--ui-control-box-lg)] [--ui-control-px:--spacing(4)] [--ui-control-py:--spacing(4)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        root: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-lg--leading)',
        wrapper: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)'
      },
      xl: {
        field: '[--ui-control-box:var(--ui-control-box-xl)] [--ui-control-px:--spacing(4.5)] [--ui-control-py:--spacing(4.5)] [--ui-control-icon-size:calc(var(--ui-control-box)-(--spacing(0.5)))]',
        root: 'size-(--ui-control-box)',
        icon: 'size-(--ui-control-icon-size)',
        container: 'h-(--ui-control-text-xl--leading)',
        wrapper: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)'
      }
    },
    required: {
      true: {
        label: `after:content-['*'/''] after:ms-0.5 after:text-error`
      }
    },
    highlight: {
      true: {
        root: 'ring-accent'
      },
      false: ''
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
        field: 'hover:not-has-data-disabled:not-has-focus-visible:not-has-data-checked:border-strong'
      }
    },
    {
      variant: 'list',
      indicator: ['start', 'end'],
      class: {
        root: focusControl
      }
    },
    {
      variant: 'list',
      indicator: 'hidden',
      class: {
        field: focusCard
      }
    },
    {
      indicator: 'hidden',
      highlight: true,
      class: {
        field: 'not-has-data-disabled:border-accent not-has-data-disabled:has-data-checked:border-accent'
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
