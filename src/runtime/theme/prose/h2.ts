import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative text-[calc(1em*var(--ui-prose-scale-ratio)*var(--ui-prose-scale-ratio)*var(--ui-prose-scale-ratio))] leading-tight text-strong font-(--ui-font-weight-heading,--theme(--font-weight-bold)) mt-[calc(var(--ui-prose-flow)*2)] mb-[calc(var(--ui-prose-flow)/2)] scroll-mt-[calc(var(--ui-prose-flow)*2+45px+var(--ui-header-height))] lg:scroll-mt-[calc(var(--ui-prose-flow)*2+var(--ui-header-height))] [&>a]:rounded-sm [&>a]:outline-focus [&>a]:focus-visible:outline-(length:--ui-focus-width) [&>a>code]:border-dashed [&>a>code]:border-accent-default hover:[&>a>code]:border-primary hover:[&>a>code]:text-primary [&_code]:font-(--ui-font-weight-heading,--theme(--font-weight-bold)) [&>a>code]:transition-colors',
    leading: 'absolute -ms-8 top-[calc(0.5lh-0.75rem)] opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-soft group-hover:text-primary group-focus:text-primary rounded-md hidden lg:flex text-muted transition',
    leadingIcon: 'size-4 shrink-0',
    link: 'group lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2'
  }
})
