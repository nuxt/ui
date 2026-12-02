import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'hidden lg:flex'
  },
  variants: {
    side: {
      left: '',
      right: ''
    }
  }
})
