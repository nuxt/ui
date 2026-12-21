import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'py-3 px-4 font-semibold text-[0.875em] leading-(--ui-prose-leading) text-strong bg-tint bg-clip-padding border-e border-y first:border-s border-default dark:border-strong'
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
