import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    base: 'py-3 px-4 text-[0.875em] leading-(--ui-prose-leading) align-top border-e border-b first:border-s border-default dark:border-strong [&_p]:my-0 [&_ul]:my-0 [&_ol]:my-0 [&_ul]:ps-4.5 [&_ol]:ps-4.5 [&_li]:my-0.5'
  },
  variants: {
    align: {
      left: { base: 'text-start' },
      center: { base: 'text-center' },
      right: { base: 'text-end' }
    }
  },
  defaultVariants: {
    align: 'left'
  }
})
