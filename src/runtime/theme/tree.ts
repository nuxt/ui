import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// `item` is UI SDK's `treeitem`: it holds the focus, and the group of its children. `label` is the row.
// So the row is styled from its label, with the data attributes of its item, and shows the focus of its own item only.
export default defineTheme({
  slots: {
    root: 'relative isolate',
    item: 'outline-none',
    label: 'relative w-full flex items-center select-none before:absolute before:inset-y-px before:inset-x-0 before:z-[-1] before:rounded-md before:outline-accent-focus [:focus-visible>&]:before:outline-(length:--ui-focus-width) data-selected:text-accent data-selected:before:bg-soft data-current:text-accent data-current:before:bg-soft not-data-selected:not-data-current:not-data-disabled:hover:text-strong not-data-selected:not-data-current:not-data-disabled:hover:before:bg-tint data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) data-pending:cursor-progress transition-colors before:transition-colors',
    // UI SDK hides the checkbox from screen readers, which hear the item's `aria-checked`
    checkbox: 'shrink-0 inline-flex items-center justify-center size-(--ui-control-box) rounded-sm ring ring-inset ring-strong text-accent-contrast *:size-[calc(var(--ui-control-box)-(--spacing(0.5)))] data-checked:bg-accent data-checked:ring-accent data-indeterminate:bg-accent data-indeterminate:ring-accent data-disabled:cursor-not-allowed',
    itemIcon: 'shrink-0 relative',
    itemText: 'truncate',
    itemTrailing: 'ms-auto inline-flex gap-(--ui-control-gap) items-center',
    itemTrailingIcon: 'shrink-0',
    // The chevron of a branch: UI SDK expands the branch when it is pressed, Alt expands everything in it
    indicator: 'shrink-0 inline-flex *:size-full transition-transform duration-200 ease-out motion-reduce:transition-none data-expanded:rotate-180',
    // The height is measured by UI SDK while the group opens or closes, and `auto` once open
    group: 'ms-[calc(var(--ui-control-px)+var(--ui-control-icon-size)/2)] ps-[calc(--spacing(1.5)-1px)] border-s border-default h-(--tree-group-height) overflow-y-clip transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none'
  },
  variants: {
    virtualize: {
      true: {
        root: 'overflow-y-auto'
      }
    },
    loading: {
      true: {
        itemIcon: 'animate-spin',
        indicator: 'animate-spin'
      }
    },
    color: colorVariant({ root: '' }),
    size: {
      xs: {
        root: '[--ui-control-box:var(--ui-control-box-xs)] [--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        label: 'px-(--ui-control-px) py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        indicator: 'size-(--ui-control-icon-size)'
      },
      sm: {
        root: '[--ui-control-box:var(--ui-control-box-sm)] [--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        label: 'px-(--ui-control-px) py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        indicator: 'size-(--ui-control-icon-size)'
      },
      md: {
        root: '[--ui-control-box:var(--ui-control-box-md)] [--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        label: 'px-(--ui-control-px) py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        indicator: 'size-(--ui-control-icon-size)'
      },
      lg: {
        root: '[--ui-control-box:var(--ui-control-box-lg)] [--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        label: 'px-(--ui-control-px) py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        indicator: 'size-(--ui-control-icon-size)'
      },
      xl: {
        root: '[--ui-control-box:var(--ui-control-box-xl)] [--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        label: 'px-(--ui-control-px) py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemTrailingIcon: 'size-(--ui-control-icon-size)',
        indicator: 'size-(--ui-control-icon-size)'
      }
    },
    // After `size`, so its `ps` refines the `px` of the size. Flat, a row is indented by its level, the depth UI SDK gives in `--tree-level`, as much as a nested group indents it
    nested: {
      false: {
        label: 'ps-[calc(var(--ui-control-px)+(var(--ui-control-px)+var(--ui-control-icon-size)/2+(--spacing(1.5)))*(var(--tree-level)-1))]'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    size: 'md',
    nested: true
  }
})
