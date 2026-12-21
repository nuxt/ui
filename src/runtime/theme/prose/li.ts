import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'my-[calc(var(--ui-prose-flow)/4)] ps-1.5 leading-(--ui-prose-leading) [&>ul]:my-0'
  }
})
