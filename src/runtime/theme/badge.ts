import { colorVariant } from './color'
import { buttonGroupVariant } from './button-group'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'font-medium inline-flex items-center',
    label: 'truncate',
    leadingIcon: 'shrink-0',
    leadingAvatar: 'shrink-0',
    trailingIcon: 'shrink-0'
  },
  variants: {
    buttonGroup: {
      horizontal: { root: buttonGroupVariant.buttonGroup.horizontal.base },
      vertical: { root: buttonGroupVariant.buttonGroup.vertical.base }
    },
    color: colorVariant({ root: '' }),
    variant: {
      solid: {
        root: 'bg-accent text-accent-contrast'
      },
      outline: {
        root: 'text-accent-default bg-default ring ring-inset ring-accent-strong'
      },
      soft: {
        root: 'bg-accent-soft text-accent-default'
      },
      subtle: {
        root: 'bg-accent-soft text-accent-default ring ring-inset ring-accent-strong'
      }
    },
    size: {
      xs: {
        root: 'text-[0.5rem]/3 [--ui-control-px:--spacing(1)] [--ui-control-py:--spacing(0.25)] [--ui-control-gap:--spacing(1)] [--ui-control-icon-size:--spacing(3)] px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) rounded-sm',
        leadingIcon: 'size-(--ui-control-icon-size)',
        // The avatar is the size of the icons, the line of the badge
        leadingAvatar: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)'
      },
      sm: {
        root: 'text-[0.625rem]/3 [--ui-control-px:--spacing(1.5)] [--ui-control-py:--spacing(0.5)] [--ui-control-gap:--spacing(1)] [--ui-control-icon-size:--spacing(3)] px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) rounded-sm',
        leadingIcon: 'size-(--ui-control-icon-size)',
        leadingAvatar: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)'
      },
      md: {
        root: 'text-xs [--ui-control-px:--spacing(2)] [--ui-control-py:--spacing(1)] [--ui-control-gap:--spacing(1)] [--ui-control-icon-size:--spacing(4)] px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) rounded-md',
        leadingIcon: 'size-(--ui-control-icon-size)',
        leadingAvatar: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)'
      },
      lg: {
        root: 'text-sm/4 [--ui-control-px:--spacing(2)] [--ui-control-py:--spacing(1.5)] [--ui-control-gap:--spacing(1.5)] [--ui-control-icon-size:--spacing(4)] px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) rounded-md',
        leadingIcon: 'size-(--ui-control-icon-size)',
        leadingAvatar: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)'
      },
      xl: {
        root: 'text-base/5 [--ui-control-px:--spacing(2.5)] [--ui-control-py:--spacing(1.5)] [--ui-control-gap:--spacing(1.5)] [--ui-control-icon-size:--spacing(5)] px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) rounded-md',
        leadingIcon: 'size-(--ui-control-icon-size)',
        leadingAvatar: 'size-(--ui-control-icon-size)',
        trailingIcon: 'size-(--ui-control-icon-size)'
      }
    },
    // Equal padding, for `square` or an icon and nothing else
    square: {
      true: {
        root: 'px-(--ui-control-py)'
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    variant: 'solid',
    size: 'md'
  }
})
