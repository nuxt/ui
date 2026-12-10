import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative inline-flex items-center justify-center shrink-0',
    base: 'rounded-full ring ring-bg flex items-center justify-center text-accent-contrast font-medium whitespace-nowrap bg-accent'
  },
  variants: {
    color: colorVariant({ base: '' }),
    size: {
      '4xs': { base: 'h-0.75 min-w-0.75 text-[0.1875rem]' },
      '3xs': { base: 'h-1 min-w-1 text-[0.25rem]' },
      '2xs': { base: 'h-1.25 min-w-1.25 text-[0.3125rem]' },
      'xs': { base: 'h-1.5 min-w-1.5 text-[0.375rem]' },
      'sm': { base: 'h-1.75 min-w-1.75 text-[0.4375rem]' },
      'md': { base: 'h-2 min-w-2 text-[0.5rem]' },
      'lg': { base: 'h-2.25 min-w-2.25 text-[0.5625rem]' },
      'xl': { base: 'h-2.5 min-w-2.5 text-[0.625rem]' },
      '2xl': { base: 'h-2.75 min-w-2.75 text-[0.6875rem]' },
      '3xl': { base: 'h-3 min-w-3 text-[0.75rem]' },
      '4xl': { base: 'h-3.25 min-w-3.25 text-[0.8125rem]' }
    },
    position: {
      'top-end': { base: 'top-0 inset-e-0' },
      'bottom-end': { base: 'bottom-0 inset-e-0' },
      'top-start': { base: 'top-0 inset-s-0' },
      'bottom-start': { base: 'bottom-0 inset-s-0' }
    },
    inset: {
      false: ''
    },
    standalone: {
      false: { base: 'absolute' }
    }
  },
  compoundVariants: [{
    position: 'top-end',
    inset: false,
    class: { base: '-translate-y-1/2 translate-x-1/2 rtl:-translate-x-1/2' }
  }, {
    position: 'bottom-end',
    inset: false,
    class: { base: 'translate-1/2 rtl:-translate-x-1/2' }
  }, {
    position: 'top-start',
    inset: false,
    class: { base: '-translate-1/2 rtl:translate-x-1/2' }
  }, {
    position: 'bottom-start',
    inset: false,
    class: { base: 'translate-y-1/2 -translate-x-1/2 rtl:translate-x-1/2' }
  }],
  defaultVariants: {
    size: 'md',
    color: 'primary',
    position: 'top-end'
  }
})
