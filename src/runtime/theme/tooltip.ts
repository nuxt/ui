import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    content: 'flex items-center gap-1 bg-overlay text-strong shadow-sm rounded-sm ring ring-default h-6 px-2.5 py-1 text-xs select-none origin-(--transform-origin) pointer-events-auto transition-[opacity,scale] duration-100 ease-out data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 data-instant:transition-none motion-reduce:transition-none',
    arrow: 'size-2.5 rotate-45 bg-overlay border-default data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:border-s data-[side=right]:border-b',
    text: 'truncate',
    kbds: `hidden lg:inline-flex items-center shrink-0 gap-0.5 not-first-of-type:before:content-['·'] not-first-of-type:before:me-0.5`
  }
})
