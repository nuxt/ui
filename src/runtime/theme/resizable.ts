import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'size-full overflow-hidden',
    panel: 'flex overflow-hidden',
    handle: 'group relative outline-focus focus-visible:outline-(length:--ui-focus-width)'
  },
  variants: {
    orientation: {
      horizontal: {
        handle: 'w-2'
      },
      vertical: {
        handle: 'h-2'
      }
    }
  }
})
