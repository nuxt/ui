import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'h-(--ui-header-height) shrink-0 flex items-center justify-between border-b border-default px-(--ui-gutter) gap-1.5',
    start: 'flex items-center gap-1.5 min-w-0',
    icon: 'shrink-0 size-5 self-center me-1.5',
    title: 'flex items-center gap-1.5 font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold)) text-strong truncate',
    center: 'hidden lg:flex',
    end: 'flex items-center shrink-0 gap-1.5',
    toggle: ''
  },
  variants: {
    toggleSide: {
      start: {
        toggle: '-ms-(--ui-control-py)'
      },
      end: {
        toggle: '-me-(--ui-control-py)'
      }
    }
  }
})
