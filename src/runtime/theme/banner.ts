import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative z-50 w-full transition-colors bg-accent text-accent-contrast',
    container: 'flex items-center justify-between gap-3 h-12',
    left: 'hidden lg:flex-1 lg:flex lg:items-center',
    center: 'flex items-center gap-1.5 min-w-0',
    right: 'lg:flex-1 flex items-center justify-end',
    icon: 'size-4 shrink-0 text-accent-contrast pointer-events-none',
    title: 'text-sm text-accent-contrast font-medium truncate',
    actions: 'flex gap-1.5 shrink-0 isolate',
    // The close takes the solid's text through its neutral roles, so its `variant` and `color` props still win
    close: '[--ui-neutral-text-default:currentColor] [--ui-neutral-text-muted:color-mix(in_oklab,currentColor_75%,transparent)] [--ui-neutral-bg-soft:color-mix(in_oklab,currentColor_10%,transparent)] [--ui-neutral-bg-strong:color-mix(in_oklab,currentColor_15%,transparent)] [--ui-neutral-border-strong:color-mix(in_oklab,currentColor_30%,transparent)] [--ui-neutral-outline-focus:color-mix(in_oklab,currentColor_25%,transparent)] [[class~="[--ui-accent:var(--ui-neutral)]"]]:[--ui-layer-bg-default:transparent] -me-(--ui-control-py)'
  },
  variants: {
    color: colorVariant({ root: '' }),
    to: {
      true: {
        root: 'outline-[color-mix(in_oklab,var(--ui-accent-text-contrast,var(--ui-text-contrast))_25%,transparent)] -outline-offset-(--ui-focus-width) has-[>a:focus-visible]:outline-(length:--ui-focus-width) hover:bg-accent-hover'
      }
    }
  },
  defaultVariants: {
    color: 'primary'
  }
})
