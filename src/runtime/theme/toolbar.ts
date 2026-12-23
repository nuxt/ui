import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'flex gap-0.5',
    group: 'flex gap-0.5',
    separator: 'shrink-0 bg-border'
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'items-center',
        group: 'items-center',
        separator: 'mx-1 w-px self-stretch'
      },
      vertical: {
        root: 'flex-col',
        group: 'flex-col',
        separator: 'my-1 h-px'
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})
