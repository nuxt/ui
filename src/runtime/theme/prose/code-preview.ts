import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'my-(--ui-prose-flow)',
    preview: 'flex justify-center border border-default dark:border-strong relative p-4 rounded-md',
    code: '[&>div>pre]:rounded-t-none [&>div]:my-0'
  },
  variants: {
    code: {
      true: {
        preview: 'border-b-0 rounded-b-none'
      }
    }
  }
})
