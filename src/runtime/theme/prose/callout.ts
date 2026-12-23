import { colorVariant } from '../color'
import { defineTheme } from '../../utils/theme'

// The surface stays neutral, `color` only reaches the icon. Inline code scopes its
// own color: `inherit` on `--ui-accent` and the roles it uses hands it the Callout's instead.
export default defineTheme({
  slots: {
    root: 'group relative block [--ui-accent:var(--ui-neutral)] px-4 py-3 rounded-md text-[0.875em] leading-(--ui-prose-leading) [&_:is(th,td)]:text-[1em] my-(--ui-prose-flow) last:mb-0 [&_a]:[&>code]:bg-none [&_code]:[--ui-accent:inherit] [&_code]:[--ui-accent-bg-soft:inherit] [&_code]:[--ui-accent-text-strong:inherit] [&_code]:[--ui-accent-text-default:inherit] [&_code]:[--ui-accent-border-default:inherit] [&_code]:[--ui-accent-outline-focus:inherit] [&_pre]:bg-default [&>div]:my-[calc(var(--ui-prose-flow)/2)] [&>[data-slot=prose-callout-icon]+p]:inline [&>[data-slot=prose-callout-icon]+[data-slot=prose-callout-external-icon]+p]:inline [&>[data-slot=prose-callout-icon]+p+*]:mt-(--ui-prose-flow) [&>[data-slot=prose-callout-icon]+[data-slot=prose-callout-external-icon]+p+*]:mt-(--ui-prose-flow) [&_ul]:my-[calc(var(--ui-prose-flow)/2)] [&_ol]:my-[calc(var(--ui-prose-flow)/2)] *:last:mb-0! [&_ul]:ps-4.5 [&_ol]:ps-4.5 [&_li]:my-0 transition-colors border border-accent-default dark:border-accent-strong bg-accent-tint bg-clip-padding text-accent-default [&_a]:text-accent [&_a]:hover:border-current [&_a]:focus-visible:border-transparent [&_a]:outline-accent-focus [&_a]:focus-visible:outline-(length:--ui-focus-width) [&_a]:focus-visible:has-[>code]:outline-0 [&_a]:[&>code]:outline-accent-focus [&_a]:hover:[&>code]:border-current [&_a]:hover:[&>code]:text-accent [&_a]:focus-visible:[&>code]:border-current [&_a]:focus-visible:[&>code]:text-accent [&>ul]:marker:text-accent-faint',
    icon: 'size-4 shrink-0 align-sub me-2 inline-block transition-colors text-accent',
    externalIcon: 'size-4 align-top absolute inset-e-2 top-2 pointer-events-none transition-colors text-accent-faint'
  },
  variants: {
    color: colorVariant({ icon: '' }),
    to: {
      true: {
        root: 'border-dashed hover:border-(--ui-text-faint) outline-accent-focus has-[>a:focus-visible]:outline-(length:--ui-focus-width) has-[>a:focus-visible]:border-accent',
        externalIcon: 'group-hover:text-muted'
      }
    }
  },
  defaultVariants: {
    color: 'neutral'
  }
})
