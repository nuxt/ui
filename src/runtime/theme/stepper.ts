import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'flex gap-4',
    header: 'flex',
    item: 'group text-center relative w-full data-disabled:opacity-(--ui-disabled-opacity) data-disabled:cursor-not-allowed',
    container: 'relative',
    trigger: 'rounded-full text-center align-middle flex items-center justify-center font-semibold group-data-[state=completed]:text-accent-contrast group-data-[state=active]:text-accent-contrast text-muted bg-soft focus-visible:outline-(length:--ui-focus-width) group-data-[state=completed]:bg-accent group-data-[state=active]:bg-accent outline-accent-focus',
    indicator: 'flex items-center justify-center size-full',
    icon: 'shrink-0',
    separator: 'absolute rounded-full bg-border-strong group-data-[state=completed]:bg-accent',
    wrapper: '',
    title: 'font-medium text-default',
    description: 'text-muted text-wrap',
    content: 'size-full'
  },

  variants: {
    orientation: {
      horizontal: {
        root: 'flex-col',
        container: 'flex justify-center',
        separator: 'top-[calc(50%-(--spacing(0.25)))] inset-s-[calc(50%+var(--ui-control-size)/2+6px)] inset-e-[calc(-50%+var(--ui-control-size)/2+6px)] h-0.5',
        wrapper: 'mt-1'
      },
      vertical: {
        header: 'flex-col gap-4',
        item: 'flex text-start gap-(--ui-control-gap)',
        separator: 'inset-s-[calc(50%-(--spacing(0.25)))] top-[calc(var(--ui-control-size)+6px)] -bottom-2.5 w-0.5'
      }
    },

    size: {
      xs: {
        root: '[--ui-control-size:--spacing(6)] [--ui-control-icon-size:--spacing(3)] [--ui-control-gap:--spacing(1.5)]',
        trigger: 'size-(--ui-control-size) text-xs',
        icon: 'size-(--ui-control-icon-size)',
        title: 'text-xs',
        description: 'text-xs',
        wrapper: 'mt-(--ui-control-gap)'
      },
      sm: {
        root: '[--ui-control-size:--spacing(8)] [--ui-control-icon-size:--spacing(4)] [--ui-control-gap:--spacing(2)]',
        trigger: 'size-(--ui-control-size) text-sm',
        icon: 'size-(--ui-control-icon-size)',
        title: 'text-xs',
        description: 'text-xs',
        wrapper: 'mt-(--ui-control-gap)'
      },
      md: {
        root: '[--ui-control-size:--spacing(10)] [--ui-control-icon-size:--spacing(5)] [--ui-control-gap:--spacing(2.5)]',
        trigger: 'size-(--ui-control-size) text-base',
        icon: 'size-(--ui-control-icon-size)',
        title: 'text-sm',
        description: 'text-sm',
        wrapper: 'mt-(--ui-control-gap)'
      },
      lg: {
        root: '[--ui-control-size:--spacing(12)] [--ui-control-icon-size:--spacing(6)] [--ui-control-gap:--spacing(3)]',
        trigger: 'size-(--ui-control-size) text-lg',
        icon: 'size-(--ui-control-icon-size)',
        title: 'text-base',
        description: 'text-base',
        wrapper: 'mt-(--ui-control-gap)'
      },
      xl: {
        root: '[--ui-control-size:--spacing(14)] [--ui-control-icon-size:--spacing(7)] [--ui-control-gap:--spacing(3.5)]',
        trigger: 'size-(--ui-control-size) text-xl',
        icon: 'size-(--ui-control-icon-size)',
        title: 'text-lg',
        description: 'text-lg',
        wrapper: 'mt-(--ui-control-gap)'
      }
    },

    color: colorVariant({ root: '' })
  },

  defaultVariants: {
    size: 'md',
    color: 'primary'
  }
})
