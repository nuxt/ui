import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// `root` is UI SDK's `role="listbox"` element: the box, which scrolls. It hides while it holds no option,
// and the `empty` or `loading` message beside it takes its place, framed the same way.
export default defineTheme({
  slots: {
    root: 'relative isolate flex flex-col min-w-0 max-h-60 p-1 scroll-py-1 overflow-y-auto rounded-lg ring ring-inset ring-default outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent has-focus-visible:outline-(length:--ui-focus-width) has-focus-visible:ring-accent data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:max-h-none data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:scroll-px-1 empty:hidden',
    group: '',
    groupLabel: 'flex items-center font-semibold text-strong',
    separator: '-mx-1 my-1 h-px bg-border',
    empty: 'rounded-lg ring ring-inset ring-default text-center text-muted',
    loading: 'flex items-center justify-center rounded-lg ring ring-inset ring-default text-muted',
    loadingIcon: 'animate-spin shrink-0',
    // A hover tints the row, the option that has focus takes the neutral fill
    // In a list where other items have an icon, an item without one starts where their text does
    item: 'group relative w-full in-data-[orientation=horizontal]:w-auto flex items-start select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) text-default hover:not-data-disabled:before:bg-tint data-highlighted:not-data-disabled:text-strong data-highlighted:not-data-disabled:before:bg-soft transition-colors before:transition-colors in-data-has-icons:not-data-has-icon:not-has-[>[data-slot=listbox-item-leading-avatar],>[data-slot=listbox-item-leading-chip]]:ps-[calc(var(--ui-control-px)-(--spacing(1))+var(--ui-control-icon-size)+var(--ui-control-gap))]',
    itemIcon: 'shrink-0 inline-flex *:size-full text-faint group-data-highlighted:not-group-data-disabled:text-default transition-colors',
    itemLeadingAvatar: 'shrink-0',
    itemLeadingChip: 'shrink-0',
    itemWrapper: 'flex-1 flex flex-col min-w-0',
    itemLabel: 'truncate',
    itemDescription: 'truncate text-muted',
    itemTrailing: 'ms-auto inline-flex gap-(--ui-control-gap) items-center',
    itemIndicator: 'shrink-0 inline-flex *:size-full'
  },
  variants: {
    size: {
      xs: {
        root: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)] text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)] gap-(--ui-control-gap)',
        empty: 'py-3 text-xs',
        loading: 'py-3',
        loadingIcon: 'size-(--ui-control-icon-size-xs)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xs--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      sm: {
        root: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)] text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)] gap-(--ui-control-gap)',
        empty: 'py-4 text-xs',
        loading: 'py-4',
        loadingIcon: 'size-(--ui-control-icon-size-sm)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-sm--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      md: {
        root: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)] text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)] gap-(--ui-control-gap)',
        empty: 'py-6 text-sm',
        loading: 'py-6',
        loadingIcon: 'size-(--ui-control-icon-size-md)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-md--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      lg: {
        root: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)] text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)] gap-(--ui-control-gap)',
        empty: 'py-7 text-sm',
        loading: 'py-7',
        loadingIcon: 'size-(--ui-control-icon-size-lg)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-lg--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      xl: {
        root: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)] text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)] gap-(--ui-control-gap)',
        empty: 'py-8 text-base',
        loading: 'py-8',
        loadingIcon: 'size-(--ui-control-icon-size-xl)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xl--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)'
      }
    },
    color: colorVariant({ root: '', empty: '', loading: '' }),
    highlight: {
      true: {
        root: 'ring-accent',
        empty: 'ring-accent',
        loading: 'ring-accent'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    size: 'md'
  }
})
