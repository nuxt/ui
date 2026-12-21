import { colorVariant } from '../color'
import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'group relative block my-(--ui-prose-flow) p-(--ui-gutter) border border-default dark:border-strong rounded-md bg-default transition-colors',
    icon: 'size-6 mb-2 block text-accent',
    title: 'text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold))',
    description: 'text-[0.9375rem] text-muted *:first:mt-0 *:last:mb-0 *:my-1',
    externalIcon: 'size-4 align-top absolute inset-e-2 top-2 text-faint pointer-events-none transition-colors'
  },
  variants: {
    color: colorVariant({ root: '' }),
    to: {
      true: {
        root: 'hover:bg-accent-soft hover:border-accent-strong outline-accent-focus has-[>a:focus-visible]:outline-(length:--ui-focus-width) has-[>a:focus-visible]:border-accent',
        externalIcon: 'group-hover:text-accent'
      }
    },
    title: {
      true: {
        description: 'mt-1'
      }
    }
  },
  defaultVariants: {
    color: 'primary'
  }
})
