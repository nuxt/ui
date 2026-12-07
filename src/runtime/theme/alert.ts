import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative overflow-hidden w-full rounded-lg p-4 flex gap-2.5',
    wrapper: 'min-w-0 flex-1 flex flex-col',
    title: 'text-sm font-medium',
    description: 'text-sm opacity-90',
    // Centered on the title's first line: the icon is 4px shorter than its line height
    icon: 'shrink-0 size-4 my-0.5',
    avatar: 'shrink-0',
    actions: 'flex flex-wrap gap-1.5 shrink-0',
    close: '-my-(--ui-control-py) -me-(--ui-control-py)'
  },
  variants: {
    color: colorVariant({ root: '' }),
    variant: {
      solid: {
        root: 'bg-accent text-accent-contrast'
      },
      outline: {
        root: 'text-accent-default bg-default ring ring-inset ring-accent-strong'
      },
      soft: {
        root: 'bg-opaque-accent-soft text-accent-default'
      },
      subtle: {
        root: 'bg-opaque-accent-soft text-accent-default ring ring-inset ring-accent-strong'
      }
    },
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
    title: {
      true: {
        description: 'mt-1'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    variant: 'solid'
  }
})
