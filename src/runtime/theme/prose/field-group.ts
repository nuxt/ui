import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    base: 'my-(--ui-prose-flow) divide-y divide-default *:not-last:pb-(--ui-prose-flow)'
  }
})
