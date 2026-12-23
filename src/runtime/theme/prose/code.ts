import { colorVariant } from '../color'
import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'px-1 py-px text-[0.875em] leading-[max(calc(1lh-0.5rem),1.4em)] font-mono font-medium rounded-sm inline-block border border-transparent bg-accent-soft text-accent'
  },
  variants: {
    color: colorVariant({ root: '' })
  },
  defaultVariants: {
    color: 'neutral'
  }
})
