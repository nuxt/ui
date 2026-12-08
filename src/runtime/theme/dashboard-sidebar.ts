import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative hidden lg:flex flex-col min-h-svh min-w-16 w-(--width) shrink-0',
    header: 'h-(--ui-header-height) shrink-0 flex items-center gap-1.5 px-4',
    body: 'flex flex-col gap-4 flex-1 overflow-y-auto px-4 py-2',
    footer: 'shrink-0 flex items-center gap-1.5 px-4 py-2',
    toggle: '',
    handle: '',
    content: 'lg:hidden',
    overlay: 'lg:hidden'
  },
  variants: {
    menu: {
      true: {
        header: 'px-(--ui-gutter)',
        body: 'px-(--ui-gutter)',
        footer: 'px-(--ui-gutter)'
      }
    },
    side: {
      left: {
        root: 'border-e border-default'
      },
      right: {
        root: ''
      }
    },
    toggleSide: {
      left: {
        toggle: ''
      },
      right: {
        toggle: 'ms-auto'
      }
    }
  }
})
