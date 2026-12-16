import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// UI SDK's parts: `root` holds the groups and the one native input, which lies over the
// slots unseen and takes every key, click and paste. So the slots draw its state: the
// slot typing goes to has `data-active` while the input has focus, and an empty one
// `data-fake-caret`, where the input's own caret would be. A hover on any slot is a
// hover on the input, so it tints them all.
export default defineTheme({
  slots: {
    root: 'group/otp-input relative inline-flex items-center gap-1.5 [&>input:disabled]:cursor-not-allowed',
    group: 'flex items-center gap-1.5',
    // Takes the look of a form error while the input has UI SDK's `data-invalid`
    slot: `relative flex items-center justify-center rounded-md text-strong not-data-filled:text-faint data-disabled:opacity-(--ui-disabled-opacity) transition-colors data-fake-caret:after:absolute data-fake-caret:after:inset-y-1/4 data-fake-caret:after:w-px data-fake-caret:after:bg-(--ui-text-strong) data-fake-caret:after:content-[''] data-fake-caret:after:animate-[caret-blink_1s_step-end_infinite] motion-reduce:data-fake-caret:after:animate-none in-[[data-slot=otp-input]:has(>[data-invalid])]:ring in-[[data-slot=otp-input]:has(>[data-invalid])]:ring-inset in-[[data-slot=otp-input]:has(>[data-invalid])]:ring-error in-[[data-slot=otp-input]:has(>[data-invalid])]:[--ui-accent:var(--ui-error)]`,
    separator: 'text-faint flex items-center justify-center data-disabled:opacity-(--ui-disabled-opacity)'
  },
  variants: {
    size: {
      xs: {
        slot: 'size-[calc(var(--ui-control-text-xs--line-height)+2*var(--ui-control-py-xs))] text-[calc(var(--ui-control-text-xs)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px))]'
      },
      sm: {
        slot: 'size-[calc(var(--ui-control-text-sm--line-height)+2*var(--ui-control-py-sm))] text-[calc(var(--ui-control-text-sm)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px))]'
      },
      md: {
        slot: 'size-[calc(var(--ui-control-text-md--line-height)+2*var(--ui-control-py-md))] text-[calc(var(--ui-control-text-md)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px))]'
      },
      lg: {
        slot: 'size-[calc(var(--ui-control-text-lg--line-height)+2*var(--ui-control-py-lg))] text-[calc(var(--ui-control-text-lg)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px))]'
      },
      xl: {
        slot: 'size-[calc(var(--ui-control-text-xl--line-height)+2*var(--ui-control-py-xl))] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)'
      }
    },
    variant: {
      outline: { slot: 'bg-default ring ring-inset ring-strong outline-accent-focus data-active:outline-(length:--ui-focus-width) data-active:ring-accent' },
      soft: { slot: 'bg-tint group-hover/otp-input:bg-soft data-active:bg-soft data-disabled:bg-tint outline-accent-focus data-active:outline-(length:--ui-focus-width)' },
      subtle: { slot: 'bg-soft ring ring-inset ring-strong outline-accent-focus data-active:outline-(length:--ui-focus-width) data-active:ring-accent' },
      ghost: { slot: 'bg-transparent group-hover/otp-input:bg-soft data-active:bg-soft data-disabled:bg-transparent outline-accent-focus data-active:outline-(length:--ui-focus-width)' },
      none: { slot: 'bg-transparent' }
    },
    color: colorVariant({ root: '' }),
    highlight: {
      true: { slot: 'ring ring-inset ring-accent' }
    }
  },
  defaultVariants: {
    size: 'md',
    color: 'primary',
    variant: 'outline'
  }
})
