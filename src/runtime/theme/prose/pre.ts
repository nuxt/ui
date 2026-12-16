import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative my-(--ui-prose-flow) group',
    header: 'flex items-center gap-1.5 border border-default dark:border-strong bg-default border-b-0 relative rounded-t-md px-4 py-2',
    filename: 'min-w-0 truncate text-default text-xs/6',
    icon: 'size-3.5 shrink-0',
    copy: 'absolute',
    base: 'group font-mono text-[0.875em] leading-(--ui-prose-leading) border border-default dark:border-strong bg-tint dark:bg-soft bg-clip-padding rounded-md px-4 py-3 whitespace-pre-wrap wrap-break-word overflow-x-auto outline-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:border-primary **:[.line]:block **:[.line.highlight]:-mx-4 **:[.line.highlight]:px-4 **:[.line.highlight]:bg-soft! dark:**:[.line.highlight]:bg-tint!'
  },
  variants: {
    filename: {
      true: {
        root: '[&>pre]:rounded-t-none [&>pre]:my-0 my-(--ui-prose-flow)',
        copy: 'top-2 inset-e-2'
      },
      false: {
        copy: 'top-3 inset-e-3'
      }
    },
    copy: {
      true: {
        header: 'pe-10',
        base: 'pe-10 **:[.line.highlight]:-me-10 **:[.line.highlight]:pe-10'
      }
    }
  }
})
