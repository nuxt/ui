import { colorVariant } from '../color'
import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    base: 'px-1 py-px text-[0.875em] leading-[calc(1lh-0.5rem)] font-mono font-medium rounded-sm inline-block border border-transparent bg-accent-soft text-accent'
  },
  variants: {
    color: colorVariant({ base: '' })
  },
  defaultVariants: {
    color: 'neutral'
  }
})
