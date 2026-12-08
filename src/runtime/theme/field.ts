import { defineTheme } from '../utils/theme'

// `root`, `label`, `description` and `error` are UI SDK's Field parts, `hint` and `help` are
// descriptions too. UI SDK marks every part with `data-required` when the control is required,
// `data-invalid` while it shows as invalid and `data-disabled`.
export default defineTheme({
  slots: {
    root: '',
    wrapper: '',
    labelWrapper: 'flex content-center items-center justify-between gap-1',
    label: `block font-medium text-default data-required:after:content-['*'] data-required:after:ms-0.5 data-required:after:text-error`,
    container: 'relative',
    description: 'text-muted',
    error: 'mt-2 text-error',
    hint: 'text-muted',
    help: 'mt-2 text-muted',
    // The parts of a field set, from the `@nuxt/ui/field` parts module
    set: 'flex min-w-0 flex-col gap-4',
    legend: 'mb-1 font-semibold text-strong',
    group: 'flex flex-col gap-4'
  },
  variants: {
    size: {
      xs: { root: 'text-xs', set: 'text-xs' },
      sm: { root: 'text-xs', set: 'text-xs' },
      md: { root: 'text-sm', set: 'text-sm' },
      lg: { root: 'text-sm', set: 'text-sm' },
      xl: { root: 'text-base', set: 'text-base' }
    },
    orientation: {
      vertical: {
        container: 'mt-1'
      },
      horizontal: {
        root: 'flex justify-between place-items-baseline gap-2'
      }
    }
  },
  defaultVariants: {
    size: 'md'
  }
})
