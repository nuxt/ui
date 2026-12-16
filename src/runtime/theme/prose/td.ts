import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'py-3 px-4 text-sm align-top border-e border-b first:border-s border-default dark:border-strong [&_code]:text-xs/5 [&_p]:my-0 [&_p]:leading-6 [&_ul]:my-0 [&_ol]:my-0 [&_ul]:ps-4.5 [&_ol]:ps-4.5 [&_li]:leading-6 [&_li]:my-0.5'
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
