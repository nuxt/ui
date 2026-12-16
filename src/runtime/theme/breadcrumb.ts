import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative min-w-0',
    list: 'flex items-center gap-(--ui-control-gap-md)',
    item: 'flex min-w-0',
    link: 'group relative flex items-center gap-(--ui-control-gap-md) text-(length:--ui-control-text-md)/(--ui-control-text-md--leading) min-w-0 rounded-md outline-accent-focus focus-visible:outline-(length:--ui-focus-width)',
    linkLeadingIcon: 'shrink-0 size-(--ui-control-icon-size-md)',
    linkLeadingAvatar: 'shrink-0',
    linkLabel: 'truncate',
    separator: 'flex',
    separatorIcon: 'shrink-0 size-(--ui-control-icon-size-md) text-muted rtl:-scale-x-100'
  },
  variants: {
    active: {
      true: {
        link: 'font-semibold text-accent'
      },
      false: {
        link: 'text-muted font-medium'
      }
    },
    disabled: {
      true: {
        link: 'cursor-not-allowed opacity-(--ui-disabled-opacity)'
      }
    },
    to: {
      true: ''
    },
    color: colorVariant({ root: '' })
  },
  compoundVariants: [{
    disabled: false,
    active: false,
    to: true,
    class: {
      link: 'hover:text-default transition-colors'
    }
  }],
  defaultVariants: {
    color: 'primary'
  }
})
