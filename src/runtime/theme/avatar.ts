import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative inline-flex items-center justify-center shrink-0 select-none rounded-full align-middle bg-opaque-accent-soft',
    image: 'size-full rounded-[inherit] object-cover',
    fallback: 'font-medium truncate text-accent-muted',
    icon: 'shrink-0 text-accent-muted',
    chip: 'contents'
  },
  variants: {
    color: colorVariant({ root: '' }),
    size: {
      '4xs': {
        root: 'size-3.5 text-[0.4375rem]'
      },
      '3xs': {
        root: 'size-4 text-[0.5rem]'
      },
      '2xs': {
        root: 'size-5 text-[0.625rem]'
      },
      'xs': {
        root: 'size-6 text-xs'
      },
      'sm': {
        root: 'size-7 text-sm'
      },
      'md': {
        root: 'size-8 text-base'
      },
      'lg': {
        root: 'size-9 text-lg'
      },
      'xl': {
        root: 'size-10 text-xl'
      },
      '2xl': {
        root: 'size-11 text-[1.375rem]'
      },
      '3xl': {
        root: 'size-12 text-2xl'
      },
      '4xl': {
        root: 'size-13 text-[1.625rem]'
      }
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'neutral'
  }
})
