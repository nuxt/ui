import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'bg-default/75 backdrop-blur-sm border-b border-default h-(--ui-header-height) sticky top-0 z-50',
    container: 'flex items-center justify-between gap-3 h-full',
    start: 'flex items-center gap-1.5',
    center: 'hidden',
    end: 'flex items-center justify-end gap-1.5',
    title: 'shrink-0 font-heading font-(--ui-font-weight-heading,--theme(--font-weight-bold)) text-xl text-strong flex items-end gap-1.5',
    toggle: '',
    content: '',
    backdrop: '',
    header: 'px-(--ui-gutter) h-(--ui-header-height) shrink-0 flex items-center justify-between gap-3',
    body: 'p-(--ui-gutter) overflow-y-auto'
  },
  variants: {
    toggleSide: {
      start: {
        toggle: '-ms-(--ui-control-py)'
      },
      end: {
        toggle: '-me-(--ui-control-py)'
      }
    },
    breakpoint: {
      'sm': {
        start: 'sm:flex-1',
        center: 'sm:flex',
        end: 'sm:flex-1',
        toggle: 'sm:hidden',
        content: 'sm:hidden',
        backdrop: 'sm:hidden'
      },
      'md': {
        start: 'md:flex-1',
        center: 'md:flex',
        end: 'md:flex-1',
        toggle: 'md:hidden',
        content: 'md:hidden',
        backdrop: 'md:hidden'
      },
      'lg': {
        start: 'lg:flex-1',
        center: 'lg:flex',
        end: 'lg:flex-1',
        toggle: 'lg:hidden',
        content: 'lg:hidden',
        backdrop: 'lg:hidden'
      },
      'xl': {
        start: 'xl:flex-1',
        center: 'xl:flex',
        end: 'xl:flex-1',
        toggle: 'xl:hidden',
        content: 'xl:hidden',
        backdrop: 'xl:hidden'
      },
      '2xl': {
        start: '2xl:flex-1',
        center: '2xl:flex',
        end: '2xl:flex-1',
        toggle: '2xl:hidden',
        content: '2xl:hidden',
        backdrop: '2xl:hidden'
      }
    }
  }
})
