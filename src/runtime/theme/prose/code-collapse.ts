import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative my-5 bg-default [&>div]:my-0 [&_pre]:max-h-[80vh] [&_pre]:pb-12',
    footer: 'h-16 absolute inset-x-px bottom-px rounded-b-md flex items-center justify-center',
    trigger: 'group relative',
    triggerIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none'
  },
  variants: {
    open: {
      true: {
        root: 'rounded-md'
      },
      false: {
        root: 'max-h-50 overflow-hidden rounded-b-md [&_pre]:overflow-hidden',
        footer: 'inset-x-0 bottom-0 border border-t-0 border-x-transparent border-b-default dark:border-b-strong bg-linear-to-t bg-clip-padding from-default from-20% before:absolute before:inset-0 before:rounded-b-md before:pointer-events-none before:bg-linear-to-t before:from-tint dark:before:from-soft'
      }
    }
  }
})
