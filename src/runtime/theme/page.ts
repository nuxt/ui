import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'flex flex-col lg:grid lg:grid-cols-10 lg:gap-10',
    start: 'lg:col-span-2',
    center: 'lg:col-span-8',
    end: 'lg:col-span-2 order-first lg:order-last'
  },
  variants: {
    start: {
      true: ''
    },
    end: {
      true: ''
    }
  },
  compoundVariants: [{
    start: true,
    end: true,
    class: {
      center: 'lg:col-span-6'
    }
  }, {
    start: false,
    end: false,
    class: {
      center: 'lg:col-span-10'
    }
  }]
})
