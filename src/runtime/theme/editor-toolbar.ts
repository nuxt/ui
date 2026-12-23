import { defineTheme } from '../utils/theme'

// The toolbar's own classes are Toolbar's: these slots add to them
export default defineTheme({
  slots: {
    root: '',
    menu: 'focus:outline-none',
    group: '',
    separator: ''
  },
  variants: {
    layout: {
      bubble: {
        root: 'bg-overlay border border-default rounded-lg p-1'
      },
      floating: {
        root: 'bg-overlay border border-default rounded-lg p-1'
      },
      fixed: {
        root: ''
      }
    }
  }
})
