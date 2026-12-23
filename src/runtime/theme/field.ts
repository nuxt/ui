import { defineTheme } from '../utils/theme'

// `root`, `label`, `description` and `error` are UI SDK's Field parts, `hint` and `help` are
// descriptions too. UI SDK marks every part with `data-required` when the control is required,
// `data-invalid` while it shows as invalid and `data-disabled`, which dims them.
// The asterisk of a required label has an empty alternative text, so it stays out of the control's name.
export default defineTheme({
  slots: {
    // The parts stack with a gap. UField's wrapper holds the label and the description, and takes no room while empty
    root: 'flex flex-col gap-1',
    wrapper: 'empty:hidden',
    labelWrapper: 'flex content-center items-center justify-between gap-1',
    label: `block font-medium text-default data-required:after:content-['*'/''] data-required:after:ms-0.5 data-required:after:text-error data-disabled:cursor-not-allowed data-disabled:opacity-75`,
    container: 'relative',
    description: 'text-muted data-disabled:opacity-75',
    error: 'mt-2 text-error data-disabled:opacity-75',
    hint: 'text-muted data-disabled:opacity-75',
    help: 'mt-2 text-muted data-disabled:opacity-75',
    // The parts of a field set, from the `@nuxt/ui/field` parts module
    set: 'flex min-w-0 flex-col gap-4',
    legend: 'mb-1 font-semibold text-strong',
    group: 'flex flex-col gap-4'
  },
  variants: {
    size: {
      xs: { root: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)', set: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)' },
      sm: { root: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)', set: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)' },
      md: { root: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)', set: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)' },
      lg: { root: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)', set: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)' },
      xl: { root: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)', set: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)' }
    },
    orientation: {
      vertical: {
        root: ''
      },
      horizontal: {
        root: 'flex-row justify-between place-items-baseline gap-2'
      }
    }
  },
  defaultVariants: {
    size: 'md'
  }
})
