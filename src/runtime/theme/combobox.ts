import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// The look of an option, shared by the items and the create option
const option = 'group relative w-full flex items-start select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) text-default data-highlighted:not-data-disabled:text-strong data-highlighted:not-data-disabled:before:bg-soft transition-colors before:transition-colors'
// The trigger: a neutral ghost button, 4px inside the box
const button = 'flex items-center me-[max(calc(var(--ui-control-px)-var(--ui-field-py)+(--spacing(1))),--spacing(1))] [--ui-accent:var(--ui-neutral)] p-[calc(var(--ui-field-py)-(--spacing(1)))] rounded-sm enabled:hover:bg-accent-soft enabled:active:bg-accent-soft disabled:cursor-not-allowed focus:outline-none transition-colors'

// `root` is ours, the box: the input or the chips, the leading, the clear button, the trigger and the content are inside it.
// It follows the state of the input, so a button in the leading doesn't light it.
// UI SDK renders a hidden `<textarea aria-hidden>` after the combobox, and with `multiple` an `<input type="hidden">` per
// value, so the root is never the `:last-child` of a button group: the button group variant skips them to find the last control
export default defineTheme({
  slots: {
    // Takes the look of a form error while its input has UI SDK's `data-invalid`
    root: 'group/combobox relative inline-flex items-center rounded-md cursor-text has-[>:autofill]:bg-accent-soft has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-(--ui-disabled-opacity) has-[>button:disabled]:cursor-not-allowed has-[>button:disabled]:opacity-(--ui-disabled-opacity) transition-colors has-[>[data-invalid]]:ring has-[>[data-invalid]]:ring-inset has-[>[data-invalid]]:ring-error has-[>[data-invalid]]:[--ui-accent:var(--ui-error)]',
    // The browser paints its autofill tint on the input alone: `bg-clip-text` keeps it behind the glyphs
    input: 'w-full min-w-0 flex-1 self-stretch border-0 appearance-none bg-transparent bg-clip-text text-strong outline-none placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py) disabled:cursor-not-allowed',
    // After the input in the DOM, so the input keeps the first tab stop. The invisible character gives the leading
    // the baseline of the text. A button there overlaps the padding of the input by its own, see `input.ts`
    leading: `order-first flex items-center ps-(--ui-control-px) has-[>button]:ps-1 [&>button:not(:has(>[data-slot=button-label]))]:ms-(--ui-field-gap) [&>button:not(:has(>[data-slot=button-label]))]:-me-(--ui-field-pad) [&>button:not(:has(>[data-slot=button-label]))]:relative [--ui-field-pad:calc(var(--ui-field-py)-(--spacing(1)))] [--ui-field-gap:max(calc(var(--ui-control-px)-var(--ui-field-pad)-(--spacing(1))),0px)] [--ui-field-icon-size:var(--ui-control-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:p-(--ui-field-pad) [&>button:not(:has(>[data-slot=button-label]))]:[--ui-control-icon-size:var(--ui-field-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:rounded-sm before:content-['x'] before:w-0 before:invisible`,
    leadingIcon: 'shrink-0 text-faint',
    leadingAvatar: 'shrink-0',
    // A copy of the selected item's icon, after the leading icon or avatar
    valueIcon: 'shrink-0 text-faint *:size-full not-first:ms-(--ui-control-gap)',
    trigger: 'group/combobox-trigger',
    // The chevron turns over while the list is open
    trailingIcon: 'shrink-0 text-faint group-data-open/combobox-trigger:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    // A neutral ghost Button, 4px inside the box like the trigger
    clear: 'me-[max(calc(var(--ui-control-px)-var(--ui-field-py)+(--spacing(1))),--spacing(1))] p-[calc(var(--ui-field-py)-(--spacing(1)))] rounded-sm',
    // With `inputInContent`, the text of the trigger: the label of the value, or the placeholder
    valueText: 'flex-1 min-w-0 truncate text-strong data-placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py)',
    // The chips wrap in their own container, so the leading and the trigger stay centered on the box whatever its
    // number of lines. They sit on the reading line, so their row gives back the difference, and keeps the height
    // of the field when it only holds the input
    chips: 'flex flex-wrap items-center flex-1 min-w-0 gap-(--ui-control-gap) px-(--ui-control-px) py-(--ui-control-py)',
    chip: 'px-1.5 py-0.5 rounded-sm font-medium inline-flex items-center gap-0.5 ring ring-inset ring-strong bg-soft text-default outline-accent-focus focus-visible:outline-(length:--ui-focus-width) data-disabled:cursor-not-allowed max-w-full',
    chipText: 'truncate',
    chipRemove: 'inline-flex items-center rounded-xs text-faint hover:text-default hover:bg-strong disabled:pointer-events-none transition-colors',
    chipRemoveIcon: 'shrink-0',
    chipsOverflow: 'shrink-0 font-medium text-muted whitespace-nowrap',
    // A `div`, no longer an SVG: a square turned on its edge, with the border of the content on its outer sides
    // UI SDK places the arrow along the edge with an inline `left` or `top`. This puts it across the edge, half out of the content
    arrow: 'size-2.5 rotate-45 bg-overlay border-default data-[side=bottom]:top-0 data-[side=bottom]:-translate-y-1/2 data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:bottom-0 data-[side=top]:translate-y-1/2 data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:right-0 data-[side=left]:translate-x-1/2 data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:left-0 data-[side=right]:-translate-x-1/2 data-[side=right]:border-s data-[side=right]:border-b',
    // Presented as a sheet, UI SDK moves the input into a header at the top of the content
    content: 'group/combobox-content max-h-[min(15rem,var(--available-height,15rem))] w-(--anchor-width) bg-overlay shadow-lg rounded-md ring ring-default overflow-hidden has-[>[data-slot=combobox-arrow]]:overflow-visible origin-(--transform-origin) pointer-events-auto data-closed:pointer-events-none! transition-[opacity,scale] duration-100 ease-out data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 motion-reduce:transition-none flex flex-col cursor-default *:data-[slot=combobox-header]:flex *:data-[slot=combobox-header]:border-b *:data-[slot=combobox-header]:border-default data-[presentation=sheet]:w-full data-[presentation=sheet]:max-h-[80dvh] data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] data-[presentation=sheet]:transition-none',
    // With `inputInContent`, the box of the input: a soft field as large as an item, inset like the items
    inputGroup: 'relative flex items-center mx-1 mt-1 rounded-md cursor-text bg-tint',
    // After the input in the DOM, so the input keeps the first place
    inputIcon: 'order-first shrink-0 ms-(--ui-control-px) size-(--ui-control-icon-size) text-faint',
    // Always in the page, a live region: its padding only shows while nothing matches. The create option takes its place
    empty: 'data-empty:p-[calc(var(--ui-control-py)+(--spacing(1)))] text-center text-muted group-has-data-[slot=combobox-create]/combobox-content:hidden',
    // A live region under the list, with the `status` slot
    status: 'px-(--ui-control-px) py-(--ui-control-py) border-t border-default text-muted',
    list: 'relative isolate p-1 scroll-py-1 overflow-y-auto flex-1 min-h-0',
    group: '',
    groupLabel: 'flex items-center font-semibold text-strong',
    separator: '-mx-1 my-1 h-px bg-border',
    // In a list where other items have an icon, an item without one starts where their text does
    item: `${option} in-data-has-icons:not-data-has-icon:not-has-[>[data-slot=combobox-item-leading-avatar],>[data-slot=combobox-item-leading-chip]]:ps-[calc(var(--ui-control-px)-(--spacing(1))+var(--ui-control-icon-size)+var(--ui-control-gap))]`,
    itemIcon: 'shrink-0 inline-flex *:size-full text-faint group-data-highlighted:not-group-data-disabled:text-default transition-colors',
    itemLeadingAvatar: 'shrink-0',
    itemLeadingChip: 'shrink-0',
    itemWrapper: 'flex-1 flex flex-col min-w-0',
    // The input's text is marked in a `<mark>`, which keeps the look of the text
    itemText: 'truncate [&_mark]:bg-transparent [&_mark]:text-strong [&_mark]:font-medium',
    itemDescription: 'truncate text-muted',
    itemTrailing: 'ms-auto inline-flex gap-(--ui-control-gap) items-center',
    itemIndicator: 'shrink-0 inline-flex *:size-full',
    // An option like the items, with its own check
    selectAll: 'group relative w-full flex items-center select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) data-disabled:pointer-events-none text-default data-highlighted:not-data-disabled:text-strong data-highlighted:not-data-disabled:before:bg-soft transition-colors before:transition-colors',
    selectAllIndicator: 'ms-auto shrink-0 inline-flex *:size-full',
    create: `${option} data-pending:cursor-progress`,
    createIcon: 'shrink-0 animate-spin'
  },
  variants: {
    buttonGroup: {
      horizontal: { root: 'first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-e-none not-first:nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-s-none not-first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-none has-focus-visible:z-1' },
      vertical: { root: 'first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-b-none not-first:nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-t-none not-first:not-nth-last-[1_of_:not(textarea[aria-hidden],input[type=hidden])]:rounded-none has-focus-visible:z-1' }
    },
    size: {
      xs: {
        root: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:calc(var(--ui-control-py-xs)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)] text-[calc(var(--ui-control-text-xs)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        chips: 'min-h-[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px)+2*var(--ui-control-py))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)]',
        chip: 'text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)]',
        chipsOverflow: 'text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)]',
        chipRemoveIcon: 'size-(--ui-control-text-xs)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-xs)-(--spacing(1)))] text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)] text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        create: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        createIcon: 'size-(--ui-control-icon-size)',
        itemDescription: 'leading-(--ui-control-text-xs--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)',
        status: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)'
      },
      sm: {
        root: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:calc(var(--ui-control-py-sm)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)] text-[calc(var(--ui-control-text-sm)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        chips: 'min-h-[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px)+2*var(--ui-control-py))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)]',
        chip: 'text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)]',
        chipsOverflow: 'text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)]',
        chipRemoveIcon: 'size-(--ui-control-text-sm)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-sm)-(--spacing(1)))] text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)] text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        create: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        createIcon: 'size-(--ui-control-icon-size)',
        itemDescription: 'leading-(--ui-control-text-sm--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)',
        status: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)'
      },
      md: {
        root: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:calc(var(--ui-control-py-md)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] text-[calc(var(--ui-control-text-md)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        chips: 'min-h-[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px)+2*var(--ui-control-py))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)]',
        chip: 'text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)]',
        chipsOverflow: 'text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)]',
        chipRemoveIcon: 'size-(--ui-control-text-md)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-md)-(--spacing(1)))] text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)] text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        create: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        createIcon: 'size-(--ui-control-icon-size)',
        itemDescription: 'leading-(--ui-control-text-md--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)',
        status: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)'
      },
      lg: {
        root: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:calc(var(--ui-control-py-lg)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)] text-[calc(var(--ui-control-text-lg)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        chips: 'min-h-[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px)+2*var(--ui-control-py))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)]',
        chip: 'text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)]',
        chipsOverflow: 'text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)]',
        chipRemoveIcon: 'size-(--ui-control-text-lg)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-lg)-(--spacing(1)))] text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)] text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        create: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        createIcon: 'size-(--ui-control-icon-size)',
        itemDescription: 'leading-(--ui-control-text-lg--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)',
        status: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)'
      },
      xl: {
        root: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-field-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        content: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        valueIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        chips: 'min-h-[calc(var(--ui-control-text-xl--line-height)+2*var(--ui-control-py))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)]',
        chip: 'text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)]',
        chipsOverflow: 'text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)]',
        chipRemoveIcon: 'size-(--ui-control-text-xl)',
        inputGroup: '[--ui-control-px:calc(var(--ui-control-px-xl)-(--spacing(1)))] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)] text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        selectAll: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        create: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        selectAllIndicator: 'size-(--ui-control-icon-size)',
        createIcon: 'size-(--ui-control-icon-size)',
        itemDescription: 'leading-(--ui-control-text-xl--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        itemIndicator: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        status: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)'
      }
    },
    // The input takes the focus, in the box or in the chips. With `inputInContent` the trigger does
    variant: {
      outline: { root: 'bg-default ring ring-inset ring-strong outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width) has-[input:focus-visible]:ring-accent has-[>button:focus-visible]:outline-(length:--ui-focus-width) has-[>button:focus-visible]:ring-accent' },
      soft: { root: 'bg-tint hover:bg-soft has-[input:focus]:bg-soft has-[>button:focus]:bg-soft has-[input:disabled]:bg-tint has-[>button:disabled]:bg-tint outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width) has-[>button:focus-visible]:outline-(length:--ui-focus-width)' },
      subtle: { root: 'bg-soft ring ring-inset ring-strong outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width) has-[input:focus-visible]:ring-accent has-[>button:focus-visible]:outline-(length:--ui-focus-width) has-[>button:focus-visible]:ring-accent' },
      ghost: { root: 'bg-transparent hover:bg-soft has-[input:focus]:bg-soft has-[>button:focus]:bg-soft has-[input:disabled]:bg-transparent dark:has-[input:disabled]:bg-transparent has-[>button:disabled]:bg-transparent dark:has-[>button:disabled]:bg-transparent outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width) has-[>button:focus-visible]:outline-(length:--ui-focus-width)' },
      none: { root: 'bg-transparent' }
    },
    color: colorVariant({ root: '' }),
    // Next to a leading or a trigger, the padding of the input, the chips or the value text is the gap to it
    leading: {
      true: { input: 'ps-(--ui-control-gap)', chips: 'ps-(--ui-control-gap)', valueText: 'ps-(--ui-control-gap)' }
    },
    trailing: {
      true: { input: 'pe-(--ui-control-gap)', chips: 'pe-(--ui-control-gap)', valueText: 'pe-(--ui-control-gap)' }
    },
    // The component turns it off on the trailing icon when the leading one is the loading icon
    loading: {
      true: {
        leadingIcon: 'animate-spin',
        trailingIcon: 'animate-spin'
      }
    },
    highlight: {
      true: { root: 'ring ring-inset ring-accent' }
    },
    // With `multiple`, the chips container has the padding and the input wraps under the chips when it runs out of room
    multiple: {
      true: { input: 'p-0 min-w-auto' },
      false: ''
    },
    // The chips stay on one line and the ones that don't fit are counted
    chipsOverflow: {
      true: { chips: 'flex-nowrap overflow-hidden', chip: 'shrink-0', input: 'min-w-12' }
    },
    // The trigger is a small button at the end of the box, which the clear button replaces while there is something
    // to clear. With `inputInContent` it is the control: it fills the box, shows the value and holds the chevron
    inputInContent: {
      true: {
        root: 'cursor-default',
        trigger: 'flex-1 min-w-0 self-stretch flex items-center text-start rounded-[inherit] outline-none pe-(--ui-control-px) group-has-[>[data-slot=combobox-clear]]/combobox:pe-0 group-has-[>[data-slot=combobox-clear]]/combobox:*:data-[slot=combobox-trailing-icon]:hidden disabled:cursor-not-allowed'
      },
      false: {
        trigger: `${button} group-has-[>[data-slot=combobox-clear]]/combobox:hidden`
      }
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'primary',
    variant: 'outline'
  }
})
