import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative text-2xl text-strong font-(--ui-font-weight-heading,--theme(--font-weight-bold)) mt-12 mb-6 scroll-mt-[calc(48px+45px+var(--ui-header-height))] lg:scroll-mt-[calc(48px+var(--ui-header-height))] [&>a]:rounded-sm [&>a]:outline-focus [&>a]:focus-visible:outline-(length:--ui-focus-width) [&>a>code]:border-dashed [&>a>code]:border-accent-default hover:[&>a>code]:border-primary hover:[&>a>code]:text-primary [&_code]:text-xl/7 [&_code]:font-(--ui-font-weight-heading,--theme(--font-weight-bold)) [&>a>code]:transition-colors',
    leading: 'absolute -ms-8 top-1 opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-soft group-hover:text-primary group-focus:text-primary rounded-md hidden lg:flex text-muted transition',
    leadingIcon: 'size-4 shrink-0',
    link: 'group lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2'
  }
})
