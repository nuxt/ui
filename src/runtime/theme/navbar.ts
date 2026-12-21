import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'h-(--ui-header-height) shrink-0 flex items-center justify-between gap-1.5 border-b border-default px-(--ui-gutter)',
    start: 'flex items-center gap-1.5 min-w-0',
    icon: 'shrink-0 size-5 self-center me-1.5',
    title: 'font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold)) text-strong truncate',
    center: 'hidden lg:flex',
    end: 'flex items-center shrink-0 gap-1.5',
    toggle: '',
    toggleIcon: ''
  },
  variants: {
    toggleSide: {
      // The panel icons point to the start, mirror them to point to the side of the sidebar
      start: {
        toggle: '-ms-(--ui-control-py)',
        toggleIcon: 'rtl:-scale-x-100'
      },
      end: {
        toggle: '-me-(--ui-control-py)',
        toggleIcon: '-scale-x-100 rtl:scale-x-100'
      }
    }
  }
})
