import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'outline-focus focus-visible:outline-(length:--ui-focus-width) rounded-md'
  },
  variants: {
    active: {
      true: { root: 'text-primary' },
      false: { root: 'text-muted' }
    },
    disabled: {
      true: { root: 'cursor-not-allowed opacity-(--ui-disabled-opacity)' }
    }
  },
  compoundVariants: [{
    active: false,
    disabled: false,
    class: { root: 'hover:text-default transition-colors' }
  }]
})
