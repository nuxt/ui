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
        root: 'max-h-50 overflow-hidden rounded-b-md border-b border-default dark:border-strong [&_pre]:overflow-hidden [&_pre]:border-b-0 [&_pre]:rounded-b-none',
        footer: 'bottom-0 bg-linear-to-t from-default from-20% before:absolute before:inset-0 before:rounded-b-md before:pointer-events-none before:bg-linear-to-t before:from-tint dark:before:from-soft'
      }
    }
  }
})
