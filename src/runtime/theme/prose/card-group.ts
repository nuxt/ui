import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'grid grid-cols-1 sm:grid-cols-2 gap-(--ui-prose-flow) my-(--ui-prose-flow) *:my-0'
  }
})
