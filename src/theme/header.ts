export default {
  slots: {
    root: 'bg-default/75 backdrop-blur-sm border-b border-default h-(--ui-header-height) sticky top-0 z-50',
    container: 'flex items-center justify-between gap-3 h-full',
    left: 'flex items-center gap-1.5',
    center: 'hidden',
    right: 'flex items-center justify-end gap-1.5',
    title: 'shrink-0 font-bold text-xl text-highlighted flex items-end gap-1.5',
    toggle: '',
    content: '',
    overlay: '',
    header: 'px-4 sm:px-6 h-(--ui-header-height) shrink-0 flex items-center justify-between gap-3',
    body: 'p-4 sm:p-6 overflow-y-auto'
  },
  variants: {
    toggleSide: {
      left: {
        toggle: '-ms-1.5'
      },
      right: {
        toggle: '-me-1.5'
      }
    },
    breakpoint: {
      'sm': {
        left: 'sm:flex-1',
        center: 'sm:flex',
        right: 'sm:flex-1',
        toggle: 'sm:hidden',
        content: 'sm:hidden',
        overlay: 'sm:hidden'
      },
      'md': {
        left: 'md:flex-1',
        center: 'md:flex',
        right: 'md:flex-1',
        toggle: 'md:hidden',
        content: 'md:hidden',
        overlay: 'md:hidden'
      },
      'lg': {
        left: 'lg:flex-1',
        center: 'lg:flex',
        right: 'lg:flex-1',
        toggle: 'lg:hidden',
        content: 'lg:hidden',
        overlay: 'lg:hidden'
      },
      'xl': {
        left: 'xl:flex-1',
        center: 'xl:flex',
        right: 'xl:flex-1',
        toggle: 'xl:hidden',
        content: 'xl:hidden',
        overlay: 'xl:hidden'
      },
      '2xl': {
        left: '2xl:flex-1',
        center: '2xl:flex',
        right: '2xl:flex-1',
        toggle: '2xl:hidden',
        content: '2xl:hidden',
        overlay: '2xl:hidden'
      }
    }
  }
}
