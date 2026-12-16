import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// `item` is the row: a plain item, a checkbox item, a radio item and the trigger of a submenu share it.
// UI SDK renders an item's `shortcut` itself, as a text in a `menu-shortcut` span after the content of the row.
// Ours is that part in the trailing, with `UKbd` keys: the row hides the one UI SDK adds.
export default defineTheme({
  slots: {
    // In the top layer. A submenu is the same part, nested in the list of its parent.
    // UI SDK moves the focus to the content when the menu opens from a press, or when the pointer leaves the items:
    // the content shows no focus outline, the highlighted item is the indicator.
    // As a sheet, UI SDK places it at the bottom edge and moves it: no transition of ours there.
    // A submenu then shows in the place of its parent, under its row, as a plain list.
    content: 'group/menu-content min-w-32 max-h-(--available-height) bg-overlay text-default shadow-lg rounded-md ring ring-default outline-none overflow-hidden origin-(--transform-origin) pointer-events-auto data-closed:pointer-events-none! transition-[opacity,scale] duration-100 ease-out data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 motion-reduce:transition-none data-[presentation=sheet]:w-full data-[presentation=sheet]:max-h-[min(80dvh,var(--available-height))] data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] data-[presentation=sheet]:transition-none data-[presentation=sheet]:scale-100! data-[presentation=sheet]:data-nested:shadow-none data-[presentation=sheet]:data-nested:ring-0 data-[presentation=sheet]:data-nested:rounded-none flex flex-col',
    list: 'relative isolate p-1 scroll-py-1 overflow-y-auto flex-1 min-h-0',
    // UI SDK places the arrow along the edge with an inline `left` or `top`. This puts it across the edge, half out of the content
    arrow: 'size-2.5 rotate-45 bg-overlay border-default data-[side=bottom]:top-0 data-[side=bottom]:-translate-y-1/2 data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:bottom-0 data-[side=top]:translate-y-1/2 data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:right-0 data-[side=left]:translate-x-1/2 data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:left-0 data-[side=right]:-translate-x-1/2 data-[side=right]:border-s data-[side=right]:border-b',
    group: '',
    radioGroup: '',
    groupLabel: 'w-full flex items-center font-semibold text-strong',
    separator: '-mx-1 my-1 h-px bg-border',
    // UI SDK draws the `shortcut` of an item after its content. A row with a trailing of ours draws its keys there instead.
    // A disabled item keeps the focus, as the menu pattern asks: it is highlighted, dimmed.
    // The highlight is a neutral fill, whatever the color of the item (#6588).
    item: 'group relative w-full flex items-start select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) data-pending:cursor-progress has-data-[slot=menu-item-trailing]:*:data-[slot=menu-shortcut]:hidden',
    itemIcon: 'shrink-0 inline-flex *:size-full',
    itemLeadingAvatar: 'shrink-0',
    itemWrapper: 'flex-1 flex flex-col text-start min-w-0',
    itemLabel: 'truncate',
    itemLabelExternalIcon: 'inline-block size-3 align-top text-faint',
    itemDescription: 'truncate text-muted',
    itemTrailing: 'ms-auto inline-flex gap-(--ui-control-gap) items-center',
    // The chevron of a submenu, turned over in right to left text
    itemTrailingIcon: 'shrink-0 rtl:-scale-x-100',
    shortcut: 'hidden lg:inline-flex items-center shrink-0 ms-auto text-muted',
    itemIndicator: 'shrink-0 inline-flex *:size-full'
  },
  variants: {
    color: {
      ...colorVariant({ item: '' }),
      // A `destructive` item without a color of its own reads as an `error` one, as in UMenu
      neutral: {
        item: '[--ui-accent:var(--ui-neutral)] data-destructive:text-error data-destructive:data-highlighted:text-error',
        itemIcon: 'group-data-destructive:text-error group-data-destructive:group-data-highlighted:text-error'
      }
    },
    active: {
      true: {
        item: 'text-accent before:bg-accent-strong',
        itemIcon: 'text-accent-default'
      },
      false: {
        item: 'text-accent-default data-highlighted:text-accent data-open:text-accent data-highlighted:before:bg-soft data-open:before:bg-soft transition-colors before:transition-colors',
        itemIcon: 'text-accent-faint group-data-highlighted:text-accent-default group-data-open:text-accent-default transition-colors'
      }
    },
    loading: {
      true: {
        itemIcon: 'animate-spin'
      }
    },
    arrow: {
      true: {
        content: 'overflow-visible'
      }
    },
    size: {
      xs: {
        content: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)] text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xs--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-0.5',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      sm: {
        content: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)] text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-sm--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-0.5',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      md: {
        content: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)] text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-md--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-0.5',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      lg: {
        content: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)] text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-lg--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-1',
        itemIndicator: 'size-(--ui-control-icon-size)'
      },
      xl: {
        content: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)] text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xl--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        shortcut: 'gap-1',
        itemIndicator: 'size-(--ui-control-icon-size)'
      }
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'neutral'
  }
})
