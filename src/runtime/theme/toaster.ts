import { defineTheme } from '../utils/theme'

// The stack, the way UI SDK's toast styling lays it out: the region is as tall as the front toast,
// or the whole stack once expanded, and each toast moves by its `--toast-index` and `--toast-offset`.
// `--dir` is the way the stack grows, up from the bottom and down from the top.
export default defineTheme({
  slots: {
    region: 'm-4 w-[calc(100%-2rem)] sm:w-96 h-(--toast-front-height) data-expanded:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*0.75rem)] focus:outline-none',
    toast: 'pointer-events-auto absolute! inset-x-0 z-[calc(100-var(--toast-index))] overflow-hidden h-(--toast-height) select-none [--y:calc(var(--dir)*var(--toast-index)*0.75rem)] [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] scale-[calc(1-var(--toast-index)*0.05)] transition-[translate,scale,opacity,height] duration-400 ease-[ease] not-data-front:not-data-expanded:h-(--toast-front-height) not-data-front:not-data-expanded:*:opacity-0 *:transition-opacity *:duration-400 data-expanded:[--y:calc(var(--dir)*(var(--toast-offset)+var(--toast-index)*0.75rem))] data-expanded:scale-[1] data-starting-style:transition-none data-starting-style:data-front:[--y:calc(var(--dir)*-100%)] data-starting-style:not-data-front:opacity-0 data-ending-style:opacity-0 data-swiping:transition-none motion-reduce:transition-opacity'
  },
  variants: {
    side: {
      top: {
        toast: 'top-0 [--dir:1]'
      },
      bottom: {
        toast: 'bottom-0 [--dir:-1]'
      }
    }
  },
  defaultVariants: {
    side: 'bottom'
  }
})
