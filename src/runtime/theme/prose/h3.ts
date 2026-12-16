import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative text-xl text-strong font-(--ui-font-weight-heading,--theme(--font-weight-bold)) mt-8 mb-3 scroll-mt-[calc(32px+45px+var(--ui-header-height))] lg:scroll-mt-[calc(32px+var(--ui-header-height))] [&>a]:rounded-sm [&>a]:outline-focus [&>a]:focus-visible:outline-(length:--ui-focus-width) [&>a>code]:border-dashed [&>a>code]:border-accent-default hover:[&>a>code]:border-primary hover:[&>a>code]:text-primary [&_code]:text-lg/6 [&_code]:font-(--ui-font-weight-heading,--theme(--font-weight-bold)) [&>a>code]:transition-colors',
    leading: 'absolute -ms-8 top-0.5 opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-soft group-hover:text-primary group-focus:text-primary rounded-md hidden lg:flex text-muted transition',
    leadingIcon: 'size-4 shrink-0',
    link: 'group lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2'
  }
})
