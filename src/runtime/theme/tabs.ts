import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'flex items-center gap-2',
    // The anchor name stays inside its list. Without a scope, every indicator on the page
    // looks through every selected tab, which made 100 Tabs mount 5 times slower
    list: 'relative flex group [anchor-scope:--tabs-tab]',
    // UI SDK measures the selected tab into `--active-tab-*` in the browser. Until then,
    // like on a page rendered on the server, the indicator is anchored to that tab in CSS
    indicator: 'absolute [position-anchor:--tabs-tab] transition-[left,top,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none motion-reduce:transition-none',
    tab: 'group relative inline-flex items-center min-w-0 data-selected:[anchor-name:--tabs-tab] not-data-selected:text-muted hover:not-data-selected:not-data-disabled:text-default font-medium rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) transition-colors outline-accent-focus focus-visible:outline-(length:--ui-focus-width)',
    tabIcon: 'shrink-0 *:size-full rtl:data-mirror:-scale-x-100',
    leadingAvatar: 'shrink-0',
    label: 'truncate',
    trailingBadge: 'shrink-0',
    panel: 'w-full rounded-md focus-visible:outline-(length:--ui-focus-width) outline-accent-focus'
  },
  variants: {
    color: colorVariant({ root: '' }),
    variant: {
      // The track comes out of the block padding of the tabs, so the list is as tall
      // as a Button of the same size
      pill: {
        list: 'bg-opaque-soft rounded-lg [--ui-tabs-track-padding:min(--spacing(0.75),var(--ui-control-py))] p-(--ui-tabs-track-padding)',
        tab: 'grow data-selected:text-accent',
        indicator: 'bg-default rounded-md shadow-xs'
      },
      link: {
        list: 'border-default',
        indicator: 'bg-accent rounded-full',
        tab: 'data-selected:text-accent'
      }
    },
    orientation: {
      horizontal: {
        root: 'flex-col',
        list: 'w-full',
        indicator: 'left-(--active-tab-left,anchor(left)) w-(--active-tab-width,anchor-size(width))',
        tab: 'justify-center'
      },
      vertical: {
        list: 'flex-col',
        indicator: 'top-(--active-tab-top,anchor(top)) h-(--active-tab-height,anchor-size(height))'
      }
    },
    // The label takes the text of the size below, so it fits in the `pill` indicator, and
    // keeps the line height of its size so the height stays a Button's
    size: {
      xs: {
        list: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        tab: 'px-(--ui-control-px) py-[calc(var(--ui-control-py)-var(--ui-tabs-track-padding,0px))] text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        tabIcon: 'size-(--ui-control-icon-size)'
      },
      sm: {
        list: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        tab: 'px-(--ui-control-px) py-[calc(var(--ui-control-py)-var(--ui-tabs-track-padding,0px))] text-(length:--ui-control-text-xs)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        tabIcon: 'size-(--ui-control-icon-size)'
      },
      md: {
        list: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        tab: 'px-(--ui-control-px) py-[calc(var(--ui-control-py)-var(--ui-tabs-track-padding,0px))] text-(length:--ui-control-text-sm)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        tabIcon: 'size-(--ui-control-icon-size)'
      },
      lg: {
        list: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        tab: 'px-(--ui-control-px) py-[calc(var(--ui-control-py)-var(--ui-tabs-track-padding,0px))] text-(length:--ui-control-text-md)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        tabIcon: 'size-(--ui-control-icon-size)'
      },
      xl: {
        list: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        tab: 'px-(--ui-control-px) py-[calc(var(--ui-control-py)-var(--ui-tabs-track-padding,0px))] text-(length:--ui-control-text-lg)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        tabIcon: 'size-(--ui-control-icon-size)'
      }
    },
    // Equal padding, for tabs that only show an icon. After `size`, which sets the
    // horizontal padding
    square: {
      true: { tab: 'px-[calc(var(--ui-control-py)-var(--ui-tabs-track-padding,0px))]' }
    }
  },
  compoundVariants: [{
    orientation: 'horizontal',
    variant: 'pill',
    class: {
      indicator: 'inset-y-(--ui-tabs-track-padding)'
    }
  }, {
    orientation: 'horizontal',
    variant: 'link',
    class: {
      list: 'border-b -mb-px',
      indicator: '-bottom-px h-px'
    }
  }, {
    orientation: 'vertical',
    variant: 'pill',
    class: {
      indicator: 'inset-x-(--ui-tabs-track-padding)',
      list: 'items-center',
      tab: 'w-full justify-center'
    }
  }, {
    orientation: 'vertical',
    variant: 'link',
    class: {
      list: 'border-s -ms-px',
      indicator: '-inset-s-px w-px'
    }
  }],
  defaultVariants: {
    color: 'primary',
    variant: 'pill',
    size: 'md',
    orientation: 'horizontal'
  }
})
