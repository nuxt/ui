import { colorVariant } from './color'
import { buttonGroupVariantRoot } from './button-group'
import { defineTheme } from '../utils/theme'

// The look of a suggestion, the one of a Combobox item
const option = 'group relative w-full flex items-start select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) text-default data-highlighted:not-data-disabled:text-strong data-highlighted:not-data-disabled:before:bg-soft transition-colors before:transition-colors'
// The trigger and the clear button: a neutral ghost button, 4px inside the box
const button = 'me-[max(calc(var(--ui-control-px)-var(--ui-field-py)+(--spacing(1))),--spacing(1))] p-[calc(var(--ui-field-py)-(--spacing(1)))] rounded-sm'

// `root` is ours, the box: the input, the leading, the clear button, the trigger and the content are inside it.
// It follows the state of the input, so a button in the leading doesn't light it.
// UI SDK renders no hidden form control next to an autocomplete, the input is the form control
export default defineTheme({
  slots: {
    // Takes the look of a form error while its input has UI SDK's `data-invalid`
    root: 'group/autocomplete relative inline-flex items-center rounded-md cursor-text has-[>:autofill]:bg-accent-soft has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-(--ui-disabled-opacity) transition-colors has-[>[data-invalid]]:ring has-[>[data-invalid]]:ring-inset has-[>[data-invalid]]:ring-error has-[>[data-invalid]]:[--ui-accent:var(--ui-error)]',
    // The browser paints its autofill tint on the input alone: `bg-clip-text` keeps it behind the glyphs.
    // With `type="search"`, the clear button stands for the browser's own
    input: 'w-full min-w-0 flex-1 self-stretch border-0 appearance-none bg-transparent bg-clip-text text-strong outline-none placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py) disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:appearance-none',
    // After the input in the DOM, so the input keeps the first tab stop. The invisible character gives the leading
    // the baseline of the text. A button there overlaps the padding of the input by its own, see `input.ts`
    leading: `order-first flex items-center ps-(--ui-control-px) has-[>button]:ps-1 [&>button:not(:has(>[data-slot=button-label]))]:ms-(--ui-field-gap) [&>button:not(:has(>[data-slot=button-label]))]:-me-(--ui-field-pad) [&>button:not(:has(>[data-slot=button-label]))]:relative [--ui-field-pad:calc(var(--ui-field-py)-(--spacing(1)))] [--ui-field-gap:max(calc(var(--ui-control-px)-var(--ui-field-pad)-(--spacing(1))),0px)] [--ui-field-icon-size:var(--ui-control-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:p-(--ui-field-pad) [&>button:not(:has(>[data-slot=button-label]))]:[--ui-control-icon-size:var(--ui-field-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:rounded-sm before:content-['x'] before:w-0 before:invisible`,
    leadingIcon: 'shrink-0 text-faint',
    leadingAvatar: 'shrink-0',
    // A small button at the end of the box, which the clear button replaces while there is text to clear
    trigger: `group/autocomplete-trigger flex items-center ${button} [--ui-accent:var(--ui-neutral)] enabled:hover:bg-accent-soft enabled:active:bg-accent-soft disabled:cursor-not-allowed focus:outline-none transition-colors group-has-[>[data-slot=autocomplete-clear]]/autocomplete:hidden`,
    // The chevron turns over while the suggestions are open
    trailingIcon: 'shrink-0 text-faint group-data-open/autocomplete-trigger:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    // A neutral ghost Button, 4px inside the box like the trigger
    clear: button,
    // A `div`, no longer an SVG: a square turned on its edge, with the border of the content on its outer sides
    // UI SDK places the arrow along the edge with an inline `left` or `top`. This puts it across the edge, half out of the content
    arrow: 'size-2.5 rotate-45 bg-overlay border-default data-[side=bottom]:top-0 data-[side=bottom]:-translate-y-1/2 data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:bottom-0 data-[side=top]:translate-y-1/2 data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:right-0 data-[side=left]:translate-x-1/2 data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:left-0 data-[side=right]:-translate-x-1/2 data-[side=right]:border-s data-[side=right]:border-b',
    // Presented as a sheet, UI SDK moves the input into a header at the top of the content
    content: 'group/autocomplete-content max-h-[min(15rem,var(--available-height,15rem))] w-(--anchor-width) bg-overlay shadow-lg rounded-md ring ring-default overflow-hidden has-[>[data-slot=autocomplete-arrow]]:overflow-visible origin-(--transform-origin) pointer-events-auto data-closed:pointer-events-none! transition-[opacity,scale] duration-100 ease-out data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 motion-reduce:transition-none flex flex-col cursor-default *:data-[slot=autocomplete-header]:flex *:data-[slot=autocomplete-header]:border-b *:data-[slot=autocomplete-header]:border-default data-[presentation=sheet]:w-full data-[presentation=sheet]:max-h-[80dvh] data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] data-[presentation=sheet]:transition-none',
    // Always in the page, a live region: its padding only shows while nothing matches
    empty: 'data-empty:p-[calc(var(--ui-control-py)+(--spacing(1)))] text-center text-muted',
    // A live region under the list, with the `status` slot
    status: 'px-(--ui-control-px) py-(--ui-control-py) border-t border-default text-muted',
    list: 'relative isolate p-1 scroll-py-1 overflow-y-auto flex-1 min-h-0',
    group: '',
    groupLabel: 'flex items-center font-semibold text-strong',
    separator: '-mx-1 my-1 h-px bg-border',
    // In a list where other items have an icon, an item without one starts where their text does
    item: `${option} in-data-has-icons:not-data-has-icon:not-has-[>[data-slot=autocomplete-item-leading-avatar],>[data-slot=autocomplete-item-leading-chip]]:ps-[calc(var(--ui-control-px)-(--spacing(1))+var(--ui-control-icon-size)+var(--ui-control-gap))]`,
    itemIcon: 'shrink-0 inline-flex *:size-full text-faint group-data-highlighted:not-group-data-disabled:text-default transition-colors',
    itemLeadingAvatar: 'shrink-0',
    itemLeadingChip: 'shrink-0',
    itemWrapper: 'flex-1 flex flex-col min-w-0',
    // The typed text is marked in a `<mark>`, which keeps the look of the text
    itemText: 'truncate [&_mark]:bg-transparent [&_mark]:text-strong [&_mark]:font-medium',
    itemDescription: 'truncate text-muted',
    itemTrailing: 'ms-auto inline-flex gap-(--ui-control-gap) items-center'
  },
  variants: {
    ...buttonGroupVariantRoot,
    size: {
      xs: {
        root: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:calc(var(--ui-control-py-xs)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)] text-[calc(var(--ui-control-text-xs)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)] text-[calc(var(--ui-control-text-xs)-0.125rem)]/[calc(var(--ui-control-text-xs--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xs--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)',
        status: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--line-height)'
      },
      sm: {
        root: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:calc(var(--ui-control-py-sm)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)] text-[calc(var(--ui-control-text-sm)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)] text-[calc(var(--ui-control-text-sm)-0.125rem)]/[calc(var(--ui-control-text-sm--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-sm--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)',
        status: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--line-height)'
      },
      md: {
        root: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:calc(var(--ui-control-py-md)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] text-[calc(var(--ui-control-text-md)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)] text-[calc(var(--ui-control-text-md)-0.125rem)]/[calc(var(--ui-control-text-md--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-md--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)',
        status: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height)'
      },
      lg: {
        root: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:calc(var(--ui-control-py-lg)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)] text-[calc(var(--ui-control-text-lg)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px))]',
        content: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)] text-[calc(var(--ui-control-text-lg)-0.125rem)]/[calc(var(--ui-control-text-lg--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-lg--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)',
        status: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--line-height)'
      },
      xl: {
        root: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-field-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        content: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        leadingIcon: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)',
        groupLabel: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-[calc(var(--ui-control-py)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)] text-[calc(var(--ui-control-text-xl)-0.125rem)]/[calc(var(--ui-control-text-xl--leading)-0.25rem)] gap-(--ui-control-gap)',
        item: 'px-[calc(var(--ui-control-px)-(--spacing(1)))] py-(--ui-control-py) text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height) gap-(--ui-control-gap)',
        itemDescription: 'leading-(--ui-control-text-xl--leading)',
        itemIcon: 'size-(--ui-control-icon-size)',
        itemLeadingChip: 'size-(--ui-control-icon-size)',
        empty: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        status: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)'
      }
    },
    // The input takes the focus
    variant: {
      outline: { root: 'bg-default ring ring-inset ring-strong outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width) has-[input:focus-visible]:ring-accent' },
      soft: { root: 'bg-tint hover:bg-soft has-[input:focus]:bg-soft has-[input:disabled]:bg-tint outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width)' },
      subtle: { root: 'bg-soft ring ring-inset ring-strong outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width) has-[input:focus-visible]:ring-accent' },
      ghost: { root: 'bg-transparent hover:bg-soft has-[input:focus]:bg-soft has-[input:disabled]:bg-transparent dark:has-[input:disabled]:bg-transparent outline-accent-focus has-[input:focus-visible]:outline-(length:--ui-focus-width)' },
      none: { root: 'bg-transparent' }
    },
    color: colorVariant({ root: '' }),
    // Next to a leading or a trigger, the padding of the input is the gap to it
    leading: {
      true: { input: 'ps-(--ui-control-gap)' }
    },
    trailing: {
      true: { input: 'pe-(--ui-control-gap)' }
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
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'primary',
    variant: 'outline'
  }
})
