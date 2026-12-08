import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'
import { focusCard, coverCard } from './checkbox'

export default defineTheme({
  slots: {
    field: 'relative flex items-start',
    root: 'group/switch inline-flex items-center shrink-0 rounded-full border-2 border-transparent data-unchecked:bg-border-strong transition-[background] duration-200 ease-out data-checked:bg-accent',
    container: 'flex items-center',
    thumb: 'group pointer-events-none rounded-full bg-default shadow-lg ring-0 transition-[transform,translate,scale,rotate,width] duration-200 ease-out motion-reduce:transition-none data-unchecked:translate-x-0 data-unchecked:rtl:translate-x-0 flex items-center justify-center',
    icon: 'absolute shrink-0 group-data-unchecked:text-faint opacity-0 size-10/12 transition-[color,opacity] duration-200 ease-out group-data-checked:text-accent',
    wrapper: 'ms-2',
    label: 'block font-medium text-default',
    description: 'text-muted'
  },
  variants: {
    color: colorVariant({ field: '' }),
    variant: {
      list: {
        root: 'outline-accent-focus focus-visible:outline-(length:--ui-focus-width)'
      },
      card: {
        field: `px-(--ui-control-px) py-(--ui-control-py) border border-default rounded-lg hover:not-has-data-disabled:not-has-focus-visible:not-has-data-checked:bg-tint transition-colors ${focusCard} has-data-checked:border-accent-strong has-data-checked:bg-accent-soft`,
        root: 'focus-visible:outline-none',
        label: coverCard
      }
    },
    // The label and the description wrap, so they read the reading line of the size
    size: {
      xs: {
        field: '[--ui-control-box:var(--ui-control-box-xs)] [--ui-control-px:--spacing(2.5)] [--ui-control-py:--spacing(2.5)]',
        root: 'w-[calc(var(--ui-control-box)*2+(--spacing(1)))]',
        container: 'h-(--ui-control-text-xs--leading)',
        thumb: 'size-(--ui-control-box) group-active/switch:w-[calc(var(--ui-control-box)+(--spacing(0.5)))] data-checked:translate-x-(--ui-control-box) data-checked:group-active/switch:translate-x-[calc(var(--ui-control-box)-(--spacing(0.5)))] data-checked:rtl:-translate-x-(--ui-control-box) data-checked:rtl:group-active/switch:-translate-x-[calc(var(--ui-control-box)-(--spacing(0.5)))]',
        wrapper: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)'
      },
      sm: {
        field: '[--ui-control-box:var(--ui-control-box-sm)] [--ui-control-px:--spacing(3)] [--ui-control-py:--spacing(3)]',
        root: 'w-[calc(var(--ui-control-box)*2+(--spacing(1)))]',
        container: 'h-(--ui-control-text-sm--leading)',
        thumb: 'size-(--ui-control-box) group-active/switch:w-[calc(var(--ui-control-box)+(--spacing(0.5)))] data-checked:translate-x-(--ui-control-box) data-checked:group-active/switch:translate-x-[calc(var(--ui-control-box)-(--spacing(0.5)))] data-checked:rtl:-translate-x-(--ui-control-box) data-checked:rtl:group-active/switch:-translate-x-[calc(var(--ui-control-box)-(--spacing(0.5)))]',
        wrapper: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)'
      },
      md: {
        field: '[--ui-control-box:var(--ui-control-box-md)] [--ui-control-px:--spacing(3.5)] [--ui-control-py:--spacing(3.5)]',
        root: 'w-[calc(var(--ui-control-box)*2+(--spacing(1)))]',
        container: 'h-(--ui-control-text-md--leading)',
        thumb: 'size-(--ui-control-box) group-active/switch:w-[calc(var(--ui-control-box)+(--spacing(1)))] data-checked:translate-x-(--ui-control-box) data-checked:group-active/switch:translate-x-[calc(var(--ui-control-box)-(--spacing(1)))] data-checked:rtl:-translate-x-(--ui-control-box) data-checked:rtl:group-active/switch:-translate-x-[calc(var(--ui-control-box)-(--spacing(1)))]',
        wrapper: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)'
      },
      lg: {
        field: '[--ui-control-box:var(--ui-control-box-lg)] [--ui-control-px:--spacing(4)] [--ui-control-py:--spacing(4)]',
        root: 'w-[calc(var(--ui-control-box)*2+(--spacing(1)))]',
        container: 'h-(--ui-control-text-lg--leading)',
        thumb: 'size-(--ui-control-box) group-active/switch:w-[calc(var(--ui-control-box)+(--spacing(1)))] data-checked:translate-x-(--ui-control-box) data-checked:group-active/switch:translate-x-[calc(var(--ui-control-box)-(--spacing(1)))] data-checked:rtl:-translate-x-(--ui-control-box) data-checked:rtl:group-active/switch:-translate-x-[calc(var(--ui-control-box)-(--spacing(1)))]',
        wrapper: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)'
      },
      xl: {
        field: '[--ui-control-box:var(--ui-control-box-xl)] [--ui-control-px:--spacing(4.5)] [--ui-control-py:--spacing(4.5)]',
        root: 'w-[calc(var(--ui-control-box)*2+(--spacing(1)))]',
        container: 'h-(--ui-control-text-xl--leading)',
        thumb: 'size-(--ui-control-box) group-active/switch:w-[calc(var(--ui-control-box)+(--spacing(1)))] data-checked:translate-x-(--ui-control-box) data-checked:group-active/switch:translate-x-[calc(var(--ui-control-box)-(--spacing(1)))] data-checked:rtl:-translate-x-(--ui-control-box) data-checked:rtl:group-active/switch:-translate-x-[calc(var(--ui-control-box)-(--spacing(1)))]',
        wrapper: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)'
      }
    },
    checked: {
      true: {
        icon: 'group-data-checked:opacity-100'
      }
    },
    unchecked: {
      true: {
        icon: 'group-data-unchecked:opacity-100'
      }
    },
    highlight: {
      true: {
        root: 'ring ring-accent'
      },
      false: ''
    },
    required: {
      true: {
        label: `after:content-['*'] after:ms-0.5 after:text-error`
      }
    },
    disabled: {
      true: {
        field: 'opacity-(--ui-disabled-opacity)',
        root: 'cursor-not-allowed',
        label: 'cursor-not-allowed',
        description: 'cursor-not-allowed'
      }
    }
  },
  compoundVariants: [
    {
      variant: 'card',
      highlight: false,
      class: {
        field: 'hover:not-has-data-disabled:not-has-focus-visible:not-has-data-checked:border-strong'
      }
    },
    {
      variant: 'card',
      disabled: true,
      class: {
        field: 'cursor-not-allowed'
      }
    }
  ],
  defaultVariants: {
    color: 'primary',
    size: 'md',
    variant: 'list',
    highlight: false
  }
})
