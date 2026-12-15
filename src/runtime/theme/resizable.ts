import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'size-full overflow-hidden',
    panel: 'flex overflow-hidden',
    // Invisible at rest. A line shows in its middle while the pointer is over it or drags it
    handle: 'group relative outline-focus focus-visible:outline-(length:--ui-focus-width) before:absolute before:inset-0 before:transition-colors data-hovering:before:bg-primary data-dragging:before:bg-primary data-disabled:before:bg-transparent motion-reduce:before:transition-none'
  },
  variants: {
    orientation: {
      horizontal: {
        handle: 'w-2 before:mx-auto before:w-px'
      },
      vertical: {
        handle: 'h-2 before:my-auto before:h-px'
      }
    }
  }
})
