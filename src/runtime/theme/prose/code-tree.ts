import { defineTheme } from '../../utils/theme'

// `item` is UI SDK's `treeitem`: it holds the focus, and the group of its children. `label` is the row.
// So the row is styled from its label, with the data attributes of its item, and shows the focus of its own item only.
export default defineTheme({
  slots: {
    root: 'relative lg:h-112.5 my-(--ui-prose-flow) grid lg:grid-cols-3 border border-default dark:border-strong rounded-md',
    tree: 'isolate relative p-2 border-b lg:border-b-0 lg:border-e border-default dark:border-strong overflow-y-auto',
    item: 'outline-none',
    label: 'relative w-full px-2.5 py-1.5 flex items-center gap-1.5 text-sm before:absolute before:inset-y-px before:inset-x-0 before:z-[-1] before:rounded-md before:outline-focus [:focus-visible>&]:before:outline-(length:--ui-focus-width) data-selected:text-strong data-selected:before:bg-soft not-data-selected:hover:text-strong not-data-selected:hover:before:bg-tint transition-colors before:transition-colors',
    itemIcon: 'size-4 shrink-0',
    itemText: 'truncate',
    itemTrailing: 'ms-auto inline-flex gap-1.5 items-center',
    indicator: 'inline-flex shrink-0 size-5 *:size-full transform transition-transform duration-200 ease-out motion-reduce:transition-none data-expanded:rotate-180',
    group: 'ms-4.5 ps-[calc(--spacing(1.5)-1px)] border-s border-default',
    content: 'overflow-hidden lg:col-span-2 flex flex-col [&>div]:my-0 [&>div]:flex-1 [&>div]:flex [&>div]:flex-col [&>div>div]:border-0 [&>div>pre]:border-b-0 [&>div>pre]:border-s-0 [&>div>pre]:border-e-0 [&>div>pre]:rounded-s-none [&>div>pre]:flex-1 [&>div]:overflow-y-auto'
  }
})
