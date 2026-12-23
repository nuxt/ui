import { defineTheme } from '../utils/theme'

// The first and the last item of a group, skipping what sits between the items without being one:
// UI SDK renders the hidden native inputs of a form control next to it, and a popup or a tooltip in
// place next to its trigger. Spelled out, so Tailwind finds the classes.
const horizontal = 'nth-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:not-nth-last-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:rounded-e-none nth-last-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:not-nth-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:rounded-s-none not-nth-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:not-nth-last-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:rounded-none'
const vertical = 'nth-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:not-nth-last-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:rounded-b-none nth-last-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:not-nth-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:rounded-t-none not-nth-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:not-nth-last-[1_of_:not([aria-hidden],[hidden],[type=hidden],[data-slot$=-content],[data-slot$=-positioner],[data-slot$=-backdrop])]:rounded-none'

export const buttonGroupVariant = {
  buttonGroup: {
    horizontal: { base: `${horizontal} focus-visible:z-1` },
    vertical: { base: `${vertical} focus-visible:z-1` }
  }
}

// For a field whose `root` is a box around what takes the focus
export const buttonGroupVariantRoot = {
  buttonGroup: {
    horizontal: { root: `${horizontal} has-focus-visible:z-1` },
    vertical: { root: `${vertical} has-focus-visible:z-1` }
  }
}

// For a field whose `group` is the box around its `root`, the native control
export const buttonGroupVariantGroup = {
  buttonGroup: {
    horizontal: { group: `${horizontal} has-focus-visible:z-1` },
    vertical: { group: `${vertical} has-focus-visible:z-1` }
  }
}

export default defineTheme({
  slots: {
    root: 'relative'
  },
  variants: {
    size: {
      xs: '',
      sm: '',
      md: '',
      lg: '',
      xl: ''
    },
    orientation: {
      horizontal: { root: 'inline-flex -space-x-px' },
      vertical: { root: 'flex flex-col -space-y-px' }
    }
  },
  defaultVariants: {
    size: 'md'
  }
})
