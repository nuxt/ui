import { defineTheme } from '../utils/theme'

// `root` is UI SDK's `Command`, a `div` around the search field, the list and the footer.
// The list is always shown, the search field keeps the focus and the highlighted item is the indicator.
export default defineTheme({
  slots: {
    root: 'flex flex-col min-h-0 min-w-0',
    // The search field: a soft field as large as an item, inset like the items, like Select's.
    // It holds the focus while the command is in use, so it shows no focus outline
    inputGroup: 'relative flex items-center mx-1 mt-1 rounded-md cursor-text bg-tint',
    input: 'w-full min-w-0 flex-1 self-stretch border-0 appearance-none bg-transparent text-strong outline-none placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py)',
    // After the input in the DOM, so the input keeps the first place
    inputIcon: 'order-first shrink-0 ms-(--ui-control-px) size-(--ui-control-icon-size) text-faint',
    // Free standing buttons of ours, 4px inside the field like the buttons of an Input
    back: 'order-first ms-1 -me-1 rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    close: 'me-1',
    // Always in the page, a live region: its padding only shows while nothing matches
    empty: 'text-center text-muted',
    // A live region under the list, with the `status` slot
    status: 'px-(--ui-control-px) py-(--ui-control-py) border-t border-default text-muted',
    list: 'relative isolate p-1 scroll-py-1 overflow-y-auto flex-1 min-h-0 empty:hidden',
    group: '',
    groupLabel: 'flex items-center font-semibold text-strong',
    separator: '-mx-1 my-1 h-px bg-border',
    // The highlight is a neutral fill, like Select and Menu (#6588)
    // In a list where other items have an icon, an item without one starts where their text does
    item: 'group relative w-full flex items-start select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) data-pending:cursor-progress in-data-has-icons:not-data-has-icon:not-has-[>[data-slot=command-item-leading-avatar],>[data-slot=command-item-leading-chip]]:ps-[calc(var(--ui-control-py)+var(--ui-control-icon-size)+var(--ui-control-gap))]',
    itemIcon: 'shrink-0 inline-flex *:size-full',
    itemLeadingAvatar: 'shrink-0',
    itemLeadingChip: 'shrink-0',
    itemWrapper: 'flex-1 flex flex-col text-start min-w-0',
    // The search wraps what matched in a `<mark>`
    itemText: 'truncate [&_mark]:bg-transparent [&_mark]:text-strong [&_mark]:font-medium',
    itemDescription: 'truncate text-muted',
    itemTrailing: 'ms-auto inline-flex gap-(--ui-control-gap) items-center',
    // The chevron of an item that opens a page, turned over in right to left text
    itemTrailingIcon: 'shrink-0 rtl:-scale-x-100',
    shortcut: 'hidden lg:inline-flex items-center shrink-0',
    footer: 'p-1 border-t border-default'
  },
  variants: {
    size: {
      xs: {
        root: '[--ui-control-px:var(--ui-control-py-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        inputGroup: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)',
        empty: 'data-empty:py-3 text-xs',
        status: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)',
        groupLabel: 'px-(--ui-control-py) py-[calc(var(--ui-control-py)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)] text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'p-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xs--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-0.5'
      },
      sm: {
        root: '[--ui-control-px:var(--ui-control-py-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        inputGroup: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)',
        empty: 'data-empty:py-4 text-xs',
        status: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)',
        groupLabel: 'px-(--ui-control-py) py-[calc(var(--ui-control-py)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)] text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'p-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-sm--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-0.5'
      },
      md: {
        root: '[--ui-control-px:var(--ui-control-py-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        inputGroup: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)',
        empty: 'data-empty:py-6 text-sm',
        status: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)',
        groupLabel: 'px-(--ui-control-py) py-[calc(var(--ui-control-py)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)] text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'p-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-md--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-0.5'
      },
      lg: {
        root: '[--ui-control-px:var(--ui-control-py-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        inputGroup: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)',
        empty: 'data-empty:py-7 text-sm',
        status: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)',
        groupLabel: 'px-(--ui-control-py) py-[calc(var(--ui-control-py)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)] text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'p-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-lg--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-1'
      },
      xl: {
        root: '[--ui-control-px:var(--ui-control-py-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        inputGroup: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        empty: 'data-empty:py-8 text-base',
        status: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        groupLabel: 'px-(--ui-control-py) py-[calc(var(--ui-control-py)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)] text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'p-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xl--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-1'
      }
    },
    active: {
      true: {
        item: 'text-strong before:bg-strong',
        itemIcon: 'text-default'
      },
      false: {
        item: 'text-default data-highlighted:not-data-disabled:text-strong data-highlighted:not-data-disabled:before:bg-soft transition-colors before:transition-colors',
        itemIcon: 'text-faint group-data-highlighted:not-group-data-disabled:text-default transition-colors'
      }
    },
    loading: {
      true: {
        inputIcon: 'animate-spin',
        itemIcon: 'animate-spin'
      }
    }
  },
  defaultVariants: {
    size: 'md'
  }
})
