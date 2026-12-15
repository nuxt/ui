import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative',
    viewport: 'scrollbar-none outline-focus focus-visible:outline-(length:--ui-focus-width)',
    content: 'items-start',
    item: 'min-w-0 basis-full',
    controls: '',
    arrows: '',
    previous: 'absolute rounded-full',
    next: 'absolute rounded-full',
    indicatorGroup: 'absolute inset-x-0 -bottom-7 isolate flex flex-wrap items-center justify-center gap-3',
    indicator: 'relative cursor-pointer size-3 bg-border-strong data-selected:bg-neutral rounded-full after:absolute after:-inset-1.5 after:-z-1 outline-focus focus-visible:outline-(length:--ui-focus-width) transition'
  },
  variants: {
    orientation: {
      // The gap is padding before each slide, and the viewport starts that much earlier, so `basis-1/3` fits three
      vertical: {
        viewport: '-mt-4',
        item: 'pt-4',
        // The LTR arrows turned a quarter, the same in right-to-left text
        previous: 'top-4 sm:-top-12 left-1/2 -translate-x-1/2 rotate-90',
        next: 'bottom-4 sm:-bottom-12 left-1/2 -translate-x-1/2 rotate-90'
      },
      horizontal: {
        viewport: '-ms-4',
        item: 'ps-4',
        // The arrows point the LTR way, mirrored in right-to-left text
        previous: 'inset-s-4 sm:-inset-s-12 top-1/2 -translate-y-1/2 rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
        next: 'inset-e-4 sm:-inset-e-12 top-1/2 -translate-y-1/2 rtl:*:data-[slot=button-leading-icon]:-scale-x-100'
      }
    },
    // The viewport follows the tallest slide of the page, which UI SDK measures. Slides keep their own height with `items-start`.
    autoHeight: {
      true: {
        viewport: 'h-(--carousel-page-height) transition-[height] duration-200 ease-out motion-reduce:transition-none'
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})
