import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    trigger: 'group flex w-full items-center gap-1.5 text-muted text-sm data-disabled:cursor-default data-disabled:hover:text-muted hover:text-default rounded-sm outline-focus focus-visible:outline-(length:--ui-focus-width) min-w-0 transition-colors',
    leading: 'relative size-4 shrink-0',
    leadingIcon: 'size-4 shrink-0',
    chevronIcon: 'size-4 shrink-0 group-data-open:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    label: 'truncate',
    trailingIcon: 'size-4 shrink-0 group-data-open:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    // The height is measured by UI SDK while the panel opens or closes, and `auto` once open
    panel: 'h-(--collapsible-panel-height) overflow-y-clip transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none rounded-sm outline-focus has-focus-visible:outline-(length:--ui-focus-width)',
    body: 'max-h-50 pt-2 overflow-y-auto scroll-shadow-y text-sm text-faint whitespace-pre-wrap focus:outline-none'
  },
  variants: {
    chevron: {
      leading: {
        leadingIcon: 'group-hover:opacity-0'
      },
      trailing: ''
    },
    alone: {
      false: {
        leadingIcon: 'absolute inset-0 group-data-open:opacity-0 transition-opacity duration-200 ease-out',
        chevronIcon: 'absolute inset-0 opacity-0 group-hover:opacity-100 group-data-open:opacity-100 transition-[rotate,opacity] duration-200 ease-out motion-reduce:transition-none'
      }
    }
  }
})
