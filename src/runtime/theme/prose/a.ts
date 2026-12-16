import { defineTheme } from '../../utils/theme'

// Inline code in a link is opaque, `bg-soft` painted over `bg-default`, so the
// link's underline doesn't show through it. Its dashed border marks the link.
export default defineTheme({
  slots: {
    root: 'text-primary border-b border-transparent hover:border-current focus-visible:border-transparent font-medium focus-visible:rounded-xs outline-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:has-[>code]:outline-0 has-[>code]:border-b-0 [&>code]:border-dashed [&>code]:border-accent-default [&>code]:bg-default [&>code]:bg-linear-to-b [&>code]:from-soft [&>code]:to-soft [&>code]:outline-focus focus-visible:[&>code]:outline-(length:--ui-focus-width) hover:[&>code]:border-current hover:[&>code]:text-primary focus-visible:[&>code]:border-current focus-visible:[&>code]:text-primary transition-colors [&>code]:transition-colors'
  }
})
