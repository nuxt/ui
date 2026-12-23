import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'my-(--ui-prose-flow) divide-y divide-default *:not-last:pb-(--ui-prose-flow)'
  }
})
