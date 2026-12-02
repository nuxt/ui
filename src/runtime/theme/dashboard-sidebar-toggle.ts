import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'lg:hidden'
  },
  variants: {
    side: {
      left: '',
      right: ''
    }
  }
})
