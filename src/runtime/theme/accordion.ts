import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'w-full',
    item: 'border-b border-default last:border-b-0',
    header: 'flex',
    trigger: 'group flex-1 flex items-center gap-1.5 font-medium text-sm py-3.5 outline-focus focus-visible:outline-(length:--ui-focus-width) min-w-0 rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity)',
    // The height is measured by UI SDK while the panel opens or closes, and `auto` once open
    panel: 'h-(--accordion-panel-height) overflow-y-clip transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none',
    body: 'text-sm pb-3.5',
    leadingIcon: 'shrink-0 size-4',
    trailingIcon: 'shrink-0 size-4 ms-auto group-data-open:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    label: 'text-start wrap-break-word'
  }
})
