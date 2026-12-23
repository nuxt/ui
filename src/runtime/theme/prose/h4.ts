import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'text-[calc(1em*var(--ui-prose-scale-ratio))] leading-tight text-strong font-(--ui-font-weight-heading,--theme(--font-weight-bold)) mt-[calc(var(--ui-prose-flow)*1.25)] mb-[calc(var(--ui-prose-flow)/2)] scroll-mt-[calc(var(--ui-prose-flow)*1.25+45px+var(--ui-header-height))] lg:scroll-mt-[calc(var(--ui-prose-flow)*1.25+var(--ui-header-height))] [&>a]:rounded-sm [&>a]:outline-focus [&>a]:focus-visible:outline-(length:--ui-focus-width)',
    link: ''
  }
})
