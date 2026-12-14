import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'py-3 px-4 font-semibold text-sm text-strong border-e border-y first:border-s border-default'
  },
  variants: {
    align: {
      left: { root: 'text-start' },
      center: { root: 'text-center' },
      right: { root: 'text-end' }
    }
  },
  defaultVariants: {
    align: 'left'
  }
})
