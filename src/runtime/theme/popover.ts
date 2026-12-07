import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    // The popover stays mounted until the transition ends. Reduced motion keeps the fade and drops the scale. As a sheet, UI SDK places and moves it at the bottom edge.
    content: 'bg-overlay shadow-lg rounded-md ring ring-default origin-(--transform-origin) focus:outline-none pointer-events-auto transition-[opacity,scale] duration-100 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] data-[presentation=sheet]:transition-none',
    // UI SDK places the arrow along the edge with an inline `left` or `top`. This puts it across the edge, half out of the content
    arrow: 'size-2.5 rotate-45 bg-overlay border-default data-[side=bottom]:top-0 data-[side=bottom]:-translate-y-1/2 data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:bottom-0 data-[side=top]:translate-y-1/2 data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:right-0 data-[side=left]:translate-x-1/2 data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:left-0 data-[side=right]:-translate-x-1/2 data-[side=right]:border-s data-[side=right]:border-b',
    header: 'flex items-start gap-1.5 p-4',
    wrapper: 'min-w-0 flex-1',
    title: 'text-sm text-strong font-semibold',
    description: 'mt-1 text-muted text-sm',
    close: '-my-(--ui-control-py) -me-(--ui-control-py) ms-auto'
  },
  variants: {
    // With the `content` slot below it, the header leaves the space above that content to it
    content: {
      true: {
        header: 'pb-0'
      }
    }
  }
})
