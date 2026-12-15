import { buttonGroupVariant } from './button-group'
import { defineTheme } from '../utils/theme'

// Attached, the pressed toggle is lifted above its neighbors so its border shows, and the focused one above both
export default defineTheme({
  slots: {
    root: 'relative',
    toggle: '',
    // Sized like the icon of the Button the toggle is
    icon: 'inline-flex shrink-0 size-(--ui-control-icon-size) *:size-full'
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'inline-flex items-center gap-1'
      },
      vertical: {
        root: 'flex flex-col gap-1'
      }
    },
    buttonGroup: {
      horizontal: {
        root: 'gap-0 -space-x-px',
        toggle: `${buttonGroupVariant.buttonGroup.horizontal.base} data-pressed:z-1 focus-visible:z-2`
      },
      vertical: {
        root: 'gap-0 -space-y-px',
        toggle: `${buttonGroupVariant.buttonGroup.vertical.base} data-pressed:z-1 focus-visible:z-2`
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})
