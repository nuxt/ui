import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'bg-default/75 backdrop-blur-sm border-b border-default h-(--ui-header-height) sticky top-0 z-50',
    container: 'flex items-center justify-between gap-3 h-full',
    left: 'lg:flex-1 flex items-center gap-1.5',
    center: 'hidden lg:flex',
    right: 'flex items-center justify-end lg:flex-1 gap-1.5',
    title: 'shrink-0 font-heading font-(--ui-font-weight-heading,--theme(--font-weight-bold)) text-xl text-strong flex items-end gap-1.5',
    toggle: 'lg:hidden',
    content: 'lg:hidden',
    overlay: 'lg:hidden',
    header: 'px-(--ui-gutter) h-(--ui-header-height) shrink-0 flex items-center justify-between gap-3',
    body: 'p-(--ui-gutter) overflow-y-auto'
  },
  variants: {
    toggleSide: {
      left: {
        toggle: '-ms-(--ui-control-py)'
      },
      right: {
        toggle: '-me-(--ui-control-py)'
      }
    }
  }
})
