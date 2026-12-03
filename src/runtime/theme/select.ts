import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// `root` is ours: the trigger, the clear button beside it and the content are inside it. `trigger` is the box.
// UI SDK renders a hidden `<textarea aria-hidden>` after the select, and with `multiple` an `<input type="hidden">` per
// value, so the root is never the `:last-child` of a field group: the field group variant skips them to find the last control
export default defineTheme({
  slots: {
    root: 'group/select-root relative inline-flex rounded-md',
    trigger: 'group group/select relative flex-1 min-w-0 inline-flex items-center rounded-[inherit] text-strong px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) disabled:cursor-not-allowed disabled:opacity-(--ui-disabled-opacity) transition-colors',
    // The invisible character gives the leading the baseline of the text, see `input.ts`
    leading: `flex items-center before:content-['x'] before:w-0 before:invisible`,
    leadingIcon: 'shrink-0 text-faint',
    leadingAvatar: 'shrink-0',
    trailing: 'ms-auto flex items-center',
    // The chevron turns over while the list is open, and hides under the clear button while it shows
    trailingIcon: 'shrink-0 text-faint group-data-open/select:rotate-180 group-has-[>[data-slot=select-trigger]:not([data-placeholder])~[data-slot=select-clear]:not([data-disabled])]/select-root:invisible transition-transform duration-200 ease-out motion-reduce:transition-none',
    // A copy of the selected item's icon
    valueIcon: 'shrink-0 text-faint *:size-full',
    value: 'truncate pointer-events-none data-placeholder:text-faint',
    // Over the chevron, 4px inside the box like the buttons of a field. A neutral ghost button.
    // Kept mounted, it hides while there is nothing it can clear
    clear: 'group-has-[>[data-slot=select-trigger][data-placeholder]]/select-root:invisible data-disabled:invisible inline-flex items-center [--ui-accent:var(--ui-neutral)] text-accent-default hover:bg-accent-soft active:bg-accent-soft transition-colors outline-accent-focus focus-visible:outline-(length:--ui-focus-width) absolute top-1/2 -translate-y-1/2 inset-e-[calc(var(--ui-control-px)-var(--ui-field-inset))] p-(--ui-field-pad) rounded-sm [--ui-field-pad:calc(var(--ui-field-py)-(--spacing(1)))] [--ui-field-inset:min(var(--ui-field-pad),calc(var(--ui-control-px)-(--spacing(1))))]',
    clearIcon: 'shrink-0',
    // A `div`, no longer an SVG: a square turned on its edge, with the border of the content on its outer sides
    // UI SDK places the arrow along the edge with an inline `left` or `top`. This puts it across the edge, half out of the content
    arrow: 'size-2.5 rotate-45 bg-overlay border-default data-[side=bottom]:top-0 data-[side=bottom]:-translate-y-1/2 data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:bottom-0 data-[side=top]:translate-y-1/2 data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:right-0 data-[side=left]:translate-x-1/2 data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:left-0 data-[side=right]:-translate-x-1/2 data-[side=right]:border-s data-[side=right]:border-b',
    // As a sheet, UI SDK places it at the bottom edge and moves it itself, so its own transition is off
    content: 'max-h-[min(15rem,var(--available-height,15rem))] w-(--anchor-width) bg-overlay shadow-lg rounded-md ring ring-default overflow-hidden has-[>[data-slot=select-arrow]]:overflow-visible origin-(--transform-origin) pointer-events-auto data-closed:pointer-events-none! transition-[opacity,scale] duration-100 ease-out data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 motion-reduce:transition-none flex flex-col data-[presentation=sheet]:w-full data-[presentation=sheet]:max-h-[80dvh] data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] data-[presentation=sheet]:transition-none',
    // The search field: a soft field as large as an item, inset like the items. It holds the focus while the list is open, so it shows no focus outline
    inputGroup: 'relative flex items-center mx-1 mt-1 rounded-md cursor-text bg-tint hover:bg-soft has-[>:focus]:bg-soft hover:field-layer has-[>:focus]:field-layer transition-colors',
    input: 'w-full min-w-0 flex-1 self-stretch border-0 appearance-none bg-transparent text-strong outline-none placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py)',
    // After the input in the DOM, so the input keeps the first place
    inputIcon: 'order-first shrink-0 ms-(--ui-control-px) size-(--ui-control-icon-size) text-faint',
    // Always in the page, a live region: its padding only shows while nothing matches
    empty: 'data-empty:p-[calc(var(--ui-control-py)+(--spacing(1)))] text-center text-muted',
    // A live region under the list, with the `status` slot
    status: 'px-(--ui-control-px) py-(--ui-control-py) border-t border-default text-muted',
    list: 'relative isolate p-1 scroll-py-1 overflow-y-auto flex-1 min-h-0',
    // An option like the items, with its own check
    selectAll: 'group relative w-full flex items-center select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) text-default data-highlighted:not-data-disabled:text-strong data-highlighted:not-data-disabled:before:bg-soft transition-colors before:transition-colors',
    selectAllIndicator: 'ms-auto shrink-0 inline-flex *:size-full',
    group: '',
    groupLabel: 'flex items-center font-semibold text-strong',
    separator: '-mx-1 my-1 h-px bg-border',
    item: 'group relative w-full flex items-start select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) text-default data-highlighted:not-data-disabled:text-strong data-highlighted:not-data-disabled:before:bg-soft transition-colors before:transition-colors',
    itemIcon: 'shrink-0 inline-flex *:size-full text-faint group-data-highlighted:not-group-data-disabled:text-default transition-colors',
    itemLeadingAvatar: 'shrink-0',
    itemLeadingChip: 'shrink-0',
    itemWrapper: 'flex-1 flex flex-col min-w-0',
    // The search wraps what matched in a `<mark>`
    itemText: 'truncate [&_mark]:bg-transparent [&_mark]:text-strong [&_mark]:font-medium',
    itemDescription: 'truncate text-muted',
    itemTrailing: 'ms-auto inline-flex gap-(--ui-control-gap) items-center',
    itemIndicator: 'shrink-0 inline-flex *:size-full'
  },
  variants: {
    fieldGroup: {
      horizontal: { root: 'first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-e-none not-first:nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-s-none not-first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-none has-focus-visible:z-1' },
      vertical: { root: 'first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-b-none not-first:nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-t-none not-first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-none has-focus-visible:z-1' }
    },
    variant: {
      outline: { trigger: 'bg-default hover:bg-soft hover:field-layer disabled:bg-default ring ring-inset ring-strong outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent' },
      soft: { trigger: 'bg-tint hover:bg-soft focus:bg-soft hover:field-layer focus:field-layer disabled:bg-tint outline-accent-focus focus-visible:outline-(length:--ui-focus-width)' },
      subtle: { trigger: 'bg-soft field-layer hover:bg-neutral-strong disabled:bg-soft ring ring-inset ring-strong outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent' },
      ghost: { trigger: 'bg-transparent hover:bg-soft focus:bg-soft hover:field-layer focus:field-layer disabled:bg-transparent dark:disabled:bg-transparent outline-accent-focus focus-visible:outline-(length:--ui-focus-width)' },
      none: { trigger: 'bg-transparent focus:outline-none' }
    },
    color: colorVariant({ trigger: '' }),
    size: {
      xs: {
        root: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:calc(var(--ui-control-py-xs)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)] text-[calc(var(--ui-control-text-xs)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        clearIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)] text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)] gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xs--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-xs)-(--spacing(1)))] text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)',
        empty: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)',
        status: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)'
      },
      sm: {
        root: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:calc(var(--ui-control-py-sm)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)] text-[calc(var(--ui-control-text-sm)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        clearIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)] text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)] gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-sm--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-sm)-(--spacing(1)))] text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)',
        empty: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)',
        status: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)'
      },
      md: {
        root: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:calc(var(--ui-control-py-md)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] text-[calc(var(--ui-control-text-md)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        clearIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)] text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)] gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-md--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-md)-(--spacing(1)))] text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)',
        empty: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)',
        status: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)'
      },
      lg: {
        root: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:calc(var(--ui-control-py-lg)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)] text-[calc(var(--ui-control-text-lg)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        clearIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)] text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)] gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-lg--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-lg)-(--spacing(1)))] text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)',
        empty: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)',
        status: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)'
      },
      xl: {
        root: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-field-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        content: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        clearIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)] text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)] gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xl--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-xl)-(--spacing(1)))] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        empty: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        status: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)'
      }
    },
    multiple: {
      true: ''
    },
    leading: {
      true: ''
    },
    trailing: {
      true: ''
    },
    // The component turns it off on the trailing icon when the leading one is the loading icon
    loading: {
      true: {
        leadingIcon: 'animate-spin',
        trailingIcon: 'animate-spin'
      }
    },
    highlight: {
      true: { trigger: 'ring ring-inset ring-accent' }
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'primary',
    variant: 'outline'
  }
})
