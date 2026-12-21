import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'text-[calc(1em*var(--ui-prose-scale-ratio)*var(--ui-prose-scale-ratio)*var(--ui-prose-scale-ratio)*var(--ui-prose-scale-ratio))] leading-tight text-strong font-(--ui-font-weight-heading,--theme(--font-weight-bold)) mb-[calc(var(--ui-prose-flow)*1.5)] scroll-mt-[calc(45px+var(--ui-header-height))] lg:scroll-mt-(--ui-header-height)',
    link: 'inline-flex items-center gap-2'
  }
})
