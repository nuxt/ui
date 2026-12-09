import dateInput from './date-input'
import { extendTheme } from '../utils/theme'

// Same field as DateInput, a time has no year
export default extendTheme(dateInput, {
  variants: {
    size: {
      xs: { segment: () => 'not-data-[type=literal]:w-8' },
      sm: { segment: () => 'not-data-[type=literal]:w-8' },
      md: { segment: () => 'not-data-[type=literal]:w-9' },
      lg: { segment: () => 'not-data-[type=literal]:w-9' },
      xl: { segment: () => 'not-data-[type=literal]:w-10' }
    }
  }
})
