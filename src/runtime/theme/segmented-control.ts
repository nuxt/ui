import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// The look of the `pill` Tabs. The track comes out of the block padding of the items,
// so the control is as tall as a Button of the same size
export default defineTheme({
  slots: {
    root: 'relative isolate inline-flex bg-opaque-soft rounded-lg [anchor-scope:--segmented-control-item] [--ui-segmented-control-track-padding:min(--spacing(0.75),var(--ui-control-py))] p-(--ui-segmented-control-track-padding)',
    // UI SDK measures the checked item into `--segmented-control-indicator-*` in the browser. Until then,
    // like on a page rendered on the server, the indicator is anchored to that item in CSS
    indicator: 'absolute -z-1 [position-anchor:--segmented-control-item] top-(--segmented-control-indicator-top,anchor(top)) left-(--segmented-control-indicator-left,anchor(left)) w-(--segmented-control-indicator-width,anchor-size(width)) h-(--segmented-control-indicator-height,anchor-size(height)) bg-default rounded-md shadow-xs transition-[left,top,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none motion-reduce:transition-none',
    item: 'group relative inline-flex items-center justify-center grow min-w-0 px-(--ui-control-px) py-[calc(var(--ui-control-py)-var(--ui-segmented-control-track-padding))] gap-(--ui-control-gap) font-medium rounded-md data-checked:[anchor-name:--segmented-control-item] data-checked:text-accent not-data-checked:text-muted hover:not-data-checked:not-data-disabled:not-data-readonly:text-default data-readonly:cursor-default data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) transition-colors outline-accent-focus focus-visible:outline-(length:--ui-focus-width)',
    icon: 'shrink-0 size-(--ui-control-icon-size)',
    label: 'truncate'
  },
  variants: {
    color: colorVariant({ root: '' }),
    orientation: {
      horizontal: {
        root: 'items-center'
      },
      vertical: {
        root: 'flex-col',
        item: 'w-full'
      }
    },
    // The label takes the text of the size below, so it fits in the indicator, and
    // keeps the line height of its size so the height stays a Button's
    size: {
      xs: {
        root: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        item: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)'
      },
      sm: {
        root: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        item: 'text-(length:--ui-control-text-xs)/(--ui-control-text-sm--line-height)'
      },
      md: {
        root: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        item: 'text-(length:--ui-control-text-sm)/(--ui-control-text-md--line-height)'
      },
      lg: {
        root: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        item: 'text-(length:--ui-control-text-md)/(--ui-control-text-lg--line-height)'
      },
      xl: {
        root: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        item: 'text-(length:--ui-control-text-lg)/(--ui-control-text-xl--line-height)'
      }
    },
    // Equal padding, for items that only show an icon
    square: {
      true: {
        item: 'px-[calc(var(--ui-control-py)-var(--ui-segmented-control-track-padding))]'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    size: 'md',
    orientation: 'horizontal'
  }
})
