import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'my-(--ui-prose-flow)',
    trigger: 'group relative rounded-xs inline-flex items-center gap-1.5 text-muted hover:text-default text-sm outline-focus focus-visible:outline-(length:--ui-focus-width) transition-colors',
    triggerIcon: 'size-4 shrink-0 group-data-[state=open]:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    triggerLabel: 'truncate',
    content: '*:first:mt-2.5 *:last:mb-0 *:my-1.5'
  }
})
