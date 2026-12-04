import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'group overflow-hidden bg-overlay shadow-lg rounded-lg ring ring-default p-4 flex gap-2.5 outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent',
    wrapper: 'w-0 flex-1 flex flex-col',
    title: 'text-sm font-medium text-strong',
    description: 'text-sm text-muted',
    // Centered on the title's first line: the icon is 4px shorter than its line height
    icon: 'shrink-0 size-4 my-0.5 text-accent',
    avatar: 'shrink-0',
    actions: 'flex gap-1.5 shrink-0',
    close: '-my-(--ui-control-py) -me-(--ui-control-py)'
  },
  variants: {
    color: colorVariant({ root: '' }),
    orientation: {
      horizontal: {
        root: 'items-center',
        actions: 'items-center'
      },
      vertical: {
        root: 'items-start',
        actions: 'items-start mt-2.5'
      }
    },
    // A description alone, without a title above it, takes `title: false`
    title: {
      true: {
        description: 'mt-1'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    orientation: 'vertical',
    title: true
  }
})
