import { colorVariant } from './color'
import { buttonGroupVariantRoot } from './button-group'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    // Ours around UI SDK's: it holds the hidden input the form submits, and takes the place of the box in a button group
    root: 'relative inline-flex rounded-md',
    // The box, with the sizes of the buttons in it
    // Takes the look of a form error while its input has UI SDK's `data-invalid`
    group: 'flex-1 min-w-0 inline-flex items-center rounded-[inherit] cursor-text [--ui-field-pad:calc(var(--ui-field-py)-(--spacing(1)))] [--ui-field-icon-size:var(--ui-control-icon-size)] has-[>input:autofill]:bg-accent-soft has-[>input:disabled]:cursor-not-allowed has-[>input:disabled]:opacity-(--ui-disabled-opacity) transition-colors has-[>[data-invalid]]:ring has-[>[data-invalid]]:ring-inset has-[>[data-invalid]]:ring-error has-[>[data-invalid]]:[--ui-accent:var(--ui-error)]',
    control: 'w-full min-w-0 flex-1 self-stretch border-0 bg-transparent text-strong outline-none placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py) disabled:cursor-not-allowed',
    // After the input in the DOM, so the input keeps the first tab stop. The invisible
    // character gives the leading the baseline of the text, see `input.ts`
    leading: `order-first flex items-center ps-(--ui-control-px) has-[>button]:ps-1 [&>button:not(:has(>[data-slot=button-label]))]:ms-(--ui-field-gap) [&>button:not(:has(>[data-slot=button-label]))]:-me-(--ui-field-pad) [&>button:not(:has(>[data-slot=button-label]))]:relative [--ui-field-pad:calc(var(--ui-field-py)-(--spacing(1)))] [--ui-field-gap:max(calc(var(--ui-control-px)-var(--ui-field-pad)-(--spacing(1))),0px)] [--ui-field-icon-size:var(--ui-control-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:p-(--ui-field-pad) [&>button:not(:has(>[data-slot=button-label]))]:[--ui-control-icon-size:var(--ui-field-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:rounded-sm before:content-['x'] before:w-0 before:invisible`,
    // A button there is sized like in `input.ts`
    trailing: 'flex items-center pe-(--ui-control-px) has-[>button]:pe-1 [&>button:not(:has(>[data-slot=button-label]))]:me-(--ui-field-gap) [--ui-field-pad:calc(var(--ui-field-py)-(--spacing(1)))] [--ui-field-gap:max(calc(var(--ui-control-px)-var(--ui-field-pad)-(--spacing(1))),0px)] [--ui-field-icon-size:var(--ui-control-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:p-(--ui-field-pad) [&>button:not(:has(>[data-slot=button-label]))]:[--ui-control-icon-size:var(--ui-field-icon-size)] [&>button:not(:has(>[data-slot=button-label]))]:rounded-sm',
    // The scrub area of the parts: drag it to step the value. The cursor shows in place of the pointer while scrubbing
    scrubArea: 'inline-flex items-center gap-1 select-none touch-none cursor-ew-resize data-[orientation=vertical]:cursor-ns-resize',
    scrubAreaCursor: 'text-default *:size-5 -ms-2.5 -mt-2.5',
    // The step buttons, a Button each, sized like a button in the box of `input.ts`
    increment: '[--ui-control-icon-size:var(--ui-field-icon-size)] rounded-sm',
    decrement: '[--ui-control-icon-size:var(--ui-field-icon-size)] rounded-sm'
  },
  variants: {
    // The hidden input UI SDK renders is inside the root, so the root is the control of the button group
    ...buttonGroupVariantRoot,
    color: colorVariant({ group: '' }),
    size: {
      xs: { root: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:calc(var(--ui-control-py-xs)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-xs)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)] text-[calc(var(--ui-control-text-xs)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px))]' },
      sm: { root: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:calc(var(--ui-control-py-sm)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-sm)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)] text-[calc(var(--ui-control-text-sm)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px))]' },
      md: { root: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:calc(var(--ui-control-py-md)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] text-[calc(var(--ui-control-text-md)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px))]' },
      lg: { root: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:calc(var(--ui-control-py-lg)-var(--ui-control-text-step,0px)/2)] [--ui-field-py:var(--ui-control-py-lg)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)] text-[calc(var(--ui-control-text-lg)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px))]' },
      xl: { root: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] [--ui-field-py:var(--ui-control-py-xl)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)' }
    },
    variant: {
      outline: { group: 'bg-default ring ring-inset ring-strong outline-accent-focus has-[>input:focus-visible]:outline-(length:--ui-focus-width) has-[>input:focus-visible]:ring-accent' },
      soft: { group: 'bg-tint hover:bg-soft has-[>input:focus]:bg-soft has-[>input:disabled]:bg-tint outline-accent-focus has-[>input:focus-visible]:outline-(length:--ui-focus-width)' },
      subtle: { group: 'bg-soft ring ring-inset ring-strong outline-accent-focus has-[>input:focus-visible]:outline-(length:--ui-focus-width) has-[>input:focus-visible]:ring-accent' },
      ghost: { group: 'bg-transparent hover:bg-soft has-[>input:focus]:bg-soft has-[>input:disabled]:bg-transparent dark:has-[>input:disabled]:bg-transparent outline-accent-focus has-[>input:focus-visible]:outline-(length:--ui-focus-width)' },
      none: { group: 'bg-transparent' }
    },
    // The box dims as a whole, so its buttons don't dim a second time
    disabled: {
      true: {
        increment: 'data-disabled:opacity-100',
        decrement: 'data-disabled:opacity-100'
      }
    },
    orientation: {
      // The invisible character, first in the box, gives it the baseline of the text, see `input.ts`
      horizontal: {
        group: `before:content-['x'] before:w-0 before:invisible before:order-first`,
        control: 'text-center',
        increment: 'p-(--ui-field-pad) me-[max(calc(var(--ui-control-px)-var(--ui-field-pad)),--spacing(1))]',
        decrement: 'order-first p-(--ui-field-pad) ms-[max(calc(var(--ui-control-px)-var(--ui-field-pad)),--spacing(1))]'
      },
      // Both buttons stack in one column at the end, each half the box minus its 4px inset
      vertical: {
        group: 'inline-grid grid-cols-[auto_1fr_auto_auto] grid-rows-2',
        leading: 'col-start-1 row-span-2',
        control: 'col-start-2 row-span-2',
        trailing: 'col-start-3 row-span-2',
        increment: 'col-start-4 row-start-1 mt-1 me-[max(calc(var(--ui-control-px)-var(--ui-field-pad)),--spacing(1))] w-[calc(2*var(--ui-field-pad)+var(--ui-field-icon-size))] p-0 justify-center [--ui-control-icon-size:calc(var(--ui-field-pad)+var(--ui-field-icon-size)/2)]',
        decrement: 'col-start-4 row-start-2 mb-1 me-[max(calc(var(--ui-control-px)-var(--ui-field-pad)),--spacing(1))] w-[calc(2*var(--ui-field-pad)+var(--ui-field-icon-size))] p-0 justify-center [--ui-control-icon-size:calc(var(--ui-field-pad)+var(--ui-field-icon-size)/2)]'
      }
    },
    highlight: {
      true: { group: 'ring ring-inset ring-accent' }
    },
    // Next to a button, the input, the leading and the trailing give up their
    // padding: the button brings its own
    increment: {
      true: { control: 'pe-0', trailing: 'pe-0' },
      false: ''
    },
    // The value is centered between the two buttons only
    decrement: {
      true: { control: 'ps-0', leading: 'ps-0' },
      false: { control: 'text-start' }
    },
    // Next to a leading or a trailing, the padding of the input is the gap to it,
    // and the value sits against it
    leading: {
      true: { control: 'ps-(--ui-control-gap) text-start' }
    },
    trailing: {
      true: { control: 'pe-(--ui-control-gap) text-end' }
    }
  },
  // Both buttons and a horizontal layout, as `UNumberInput` renders by default, for the parts
  defaultVariants: {
    orientation: 'horizontal',
    increment: true,
    decrement: true,
    size: 'md',
    color: 'primary',
    variant: 'outline'
  }
})
