import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'rounded-md',
    backdrop: 'fixed inset-0 bg-default/75 backdrop-blur-sm',
    content: 'fixed inset-0 size-full max-w-none max-h-none p-0 bg-transparent focus:outline-none',
    close: 'size-full flex items-center justify-center cursor-zoom-out focus:outline-none',
    zoomedImage: 'w-full h-auto max-w-[95vw] max-h-[95vh] object-contain rounded-md'
  },
  variants: {
    zoom: {
      true: ''
    },
    open: {
      true: ''
    },
    width: {
      false: { root: 'w-full' }
    }
  },
  compoundVariants: [{
    zoom: true,
    open: false,
    class: { root: 'cursor-zoom-in' }
  }]
})
