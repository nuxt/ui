import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative',
    viewport: 'outline-focus focus-visible:outline-(length:--ui-focus-width)',
    container: 'items-start',
    item: 'min-w-0 shrink-0 basis-full',
    controls: '',
    arrows: '',
    prev: 'absolute rounded-full',
    next: 'absolute rounded-full',
    dots: 'absolute inset-x-0 -bottom-7 isolate flex flex-wrap items-center justify-center gap-3',
    dot: 'relative cursor-pointer size-3 bg-border-strong rounded-full after:absolute after:-inset-1.5 after:-z-1 outline-focus focus-visible:outline-(length:--ui-focus-width) transition'
  },
  variants: {
    orientation: {
      vertical: {
        container: '-mt-4',
        item: 'pt-4',
        prev: 'top-4 sm:-top-12 left-1/2 -translate-x-1/2 rotate-90 rtl:-rotate-90',
        next: 'bottom-4 sm:-bottom-12 left-1/2 -translate-x-1/2 rotate-90 rtl:-rotate-90'
      },
      horizontal: {
        container: '-ms-4',
        item: 'ps-4',
        prev: 'inset-s-4 sm:-inset-s-12 top-1/2 -translate-y-1/2',
        next: 'inset-e-4 sm:-inset-e-12 top-1/2 -translate-y-1/2'
      }
    },
    fade: {
      true: {
        item: 'transition-opacity duration-300 ease-out'
      }
    },
    active: {
      true: {
        dot: 'data-[state=active]:bg-neutral'
      }
    }
  }
})
