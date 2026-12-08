import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'
// `table` is defined here rather than in checkbox.ts, so its focus ring is too
import { focusCard } from './checkbox'

// Each item is a field with the `checkbox` theme: the checkbox, its indicator, label and description
// take their classes from there, so an app's checkbox overrides reach the items too. The empty
// slots are the group's own hooks on the same elements.
export default defineTheme({
  slots: {
    root: 'relative',
    fieldset: 'flex gap-x-2',
    legend: 'mb-1 block font-medium text-default',
    item: '',
    container: '',
    checkbox: '',
    indicator: '',
    icon: '',
    wrapper: '',
    label: '',
    description: '',
    selectAll: ''
  },
  variants: {
    orientation: {
      horizontal: {
        fieldset: 'flex-row'
      },
      vertical: {
        fieldset: 'flex-col'
      }
    },
    color: colorVariant({ root: '' }),
    variant: {
      list: {
        fieldset: 'flex-wrap'
      },
      card: {
        fieldset: 'flex-wrap'
      },
      table: {
        // Each item is a field of the `checkbox` theme, which writes the tokens of its size
        item: `px-(--ui-control-px) py-(--ui-control-py) border border-default has-data-disabled:cursor-not-allowed hover:not-has-data-disabled:not-has-focus-visible:not-has-data-checked:bg-tint transition-colors ${focusCard} has-data-checked:bg-accent-soft has-data-checked:border-accent-strong has-data-checked:z-2`,
        // Focus shows on the cell, not on the checkbox inside it
        checkbox: 'focus-visible:outline-none',
        // The label stretches over the cell, so a press anywhere toggles its checkbox
        label: 'before:absolute before:inset-0'
      }
    },
    size: {
      xs: {
        fieldset: 'gap-y-0.5',
        legend: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)'
      },
      sm: {
        fieldset: 'gap-y-0.5',
        legend: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)'
      },
      md: {
        fieldset: 'gap-y-1',
        legend: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)'
      },
      lg: {
        fieldset: 'gap-y-1',
        legend: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)'
      },
      xl: {
        fieldset: 'gap-y-1.5',
        legend: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)'
      }
    },
    required: {
      true: {
        legend: `after:content-['*'] after:ms-0.5 after:text-error`
      }
    },
    highlight: {
      true: {},
      false: {}
    },
    disabled: {
      true: {}
    }
  },
  compoundVariants: [
    {
      variant: 'table',
      highlight: false,
      class: {
        item: 'hover:not-has-data-disabled:not-has-focus-visible:not-has-data-checked:border-strong hover:not-has-data-disabled:not-has-focus-visible:not-has-data-checked:z-1'
      }
    },
    {
      orientation: 'horizontal',
      variant: 'table',
      class: {
        item: 'first-of-type:rounded-s-lg last-of-type:rounded-e-lg',
        fieldset: 'gap-0 -space-x-px'
      }
    },
    {
      orientation: 'vertical',
      variant: 'table',
      class: {
        item: 'first-of-type:rounded-t-lg last-of-type:rounded-b-lg',
        fieldset: 'gap-0 -space-y-px'
      }
    },
    {
      variant: 'table',
      disabled: true,
      class: {
        item: 'cursor-not-allowed'
      }
    }
  ],
  defaultVariants: {
    highlight: false,
    size: 'md',
    variant: 'list',
    color: 'primary'
  }
})
