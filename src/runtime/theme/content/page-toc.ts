import { colorVariant } from '../color'
import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'sticky top-(--ui-header-height) z-10 bg-default/75 lg:bg-[initial] backdrop-blur-sm -mx-(--ui-gutter) px-(--ui-gutter) lg:ms-0 flex flex-col overflow-y-auto max-h-[calc(100vh-var(--ui-header-height))]',
    collapsible: 'pt-4 sm:pt-6 pb-2.5 sm:pb-4.5 lg:py-8 border-b border-dashed border-default lg:border-0 flex flex-col lg:min-h-0',
    top: 'lg:shrink-0',
    bottom: 'hidden lg:flex lg:flex-col lg:shrink-0 gap-6',
    trigger: 'group text-sm font-semibold flex-1 flex items-center gap-1.5 py-1.5 -mt-1.5 rounded-sm outline-accent-focus focus-visible:outline-(length:--ui-focus-width) lg:shrink-0',
    title: 'truncate',
    trailing: 'ms-auto inline-flex gap-1.5 items-center',
    trailingIcon: 'size-4 transform transition-transform duration-200 ease-out motion-reduce:transition-none shrink-0 group-data-open:rotate-180 lg:hidden',
    // The height is measured by UI SDK while the panel opens or closes, and `auto` once open. It only clips while it opens or closes, so the focus ring of the first link shows
    panel: 'relative h-(--collapsible-panel-height) data-starting-style:overflow-y-clip data-closed:overflow-y-clip transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none focus:outline-none lg:min-h-[min(var(--list-height,8rem),16rem)] lg:overflow-y-auto lg:scrollbar-none lg:scroll-shadow-y',
    list: 'min-w-0',
    childList: 'ms-3',
    item: 'min-w-0',
    link: 'group relative text-sm flex items-center rounded-sm outline-accent-focus focus-visible:outline-(length:--ui-focus-width) py-1',
    linkText: 'truncate',
    indicator: '',
    indicatorLine: '',
    indicatorActive: 'bg-accent'
  },
  variants: {
    color: colorVariant({ root: '' }),
    highlightColor: colorVariant({ indicatorActive: '' }),
    active: {
      true: {
        link: 'text-accent'
      },
      false: {
        link: 'text-muted hover:text-default transition-colors'
      }
    },
    highlight: {
      true: ''
    },
    highlightVariant: {
      straight: '',
      circuit: ''
    },
    body: {
      true: {
        bottom: 'mt-6'
      }
    }
  },
  compoundVariants: [{
    highlight: true,
    highlightVariant: 'straight',
    class: {
      list: 'ms-2.5 ps-4 border-s border-default',
      item: '-ms-px',
      indicator: 'absolute ms-2.5 transition-[top,height] duration-200 ease-out motion-reduce:transition-none top-(--indicator-position) h-(--indicator-size) w-px rounded-full',
      indicatorLine: 'hidden',
      indicatorActive: 'size-full'
    }
  }, {
    highlight: true,
    highlightVariant: 'circuit',
    class: {
      list: 'ps-6.5',
      // An item with children keeps its place, the line of its child list stays under the indicator
      item: '-ms-px data-has-children:ms-0 data-has-children:ps-px',
      indicator: 'absolute ms-2.5 inset-s-0 top-0 rtl:-scale-x-100',
      indicatorLine: 'absolute inset-0 bg-border',
      indicatorActive: 'absolute w-full top-(--indicator-position) h-(--indicator-size) transition-[top,height] duration-200 ease-out motion-reduce:transition-none'
    }
  }],
  defaultVariants: {
    color: 'primary',
    highlightColor: 'primary',
    highlightVariant: 'straight'
  }
})
