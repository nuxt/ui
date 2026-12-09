import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'gap-2',
    label: 'text-default font-medium',
    value: 'flex text-faint duration-200 ease-out motion-reduce:transition-none',
    track: 'relative overflow-hidden rounded-full bg-border-strong',
    // UI SDK sets the width of the indicator inline, from the value, and none while indeterminate
    indicator: 'rounded-full duration-200 ease-out motion-reduce:transition-none motion-reduce:data-indeterminate:animate-pulse bg-accent',
    steps: 'grid items-end text-accent',
    step: 'truncate text-end row-start-1 col-start-1 transition-opacity ease-out'
  },
  variants: {
    animation: {
      'carousel': '',
      'carousel-inverse': '',
      'swing': '',
      'elastic': ''
    },
    color: colorVariant({ root: '' }),
    size: {
      xs: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xs)]',
        label: 'text-xs',
        value: 'text-xs',
        steps: 'text-xs'
      },
      sm: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-sm)]',
        label: 'text-sm',
        value: 'text-sm',
        steps: 'text-sm'
      },
      md: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-md)]',
        label: 'text-sm',
        value: 'text-sm',
        steps: 'text-sm'
      },
      lg: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-lg)]',
        label: 'text-sm',
        value: 'text-sm',
        steps: 'text-sm'
      },
      xl: {
        root: '[--ui-control-thickness:var(--ui-control-thickness-xl)]',
        label: 'text-base',
        value: 'text-base',
        steps: 'text-base'
      }
    },
    step: {
      active: {
        step: 'opacity-100'
      },
      first: {
        step: 'opacity-100 text-muted'
      },
      other: {
        step: 'opacity-0'
      },
      last: {
        step: ''
      }
    },
    orientation: {
      horizontal: {
        root: 'w-full flex flex-col',
        track: 'w-full h-(--ui-control-thickness)',
        indicator: 'h-full transition-[width] data-indeterminate:w-full',
        value: 'flex-row items-center justify-end w-(--progress-value) min-w-fit transition-[width]'
      },
      // UI SDK only fills a bar sideways: the height follows the value and the inline width is overridden
      vertical: {
        root: 'h-full flex flex-row-reverse',
        track: 'h-full w-(--ui-control-thickness) flex flex-col',
        indicator: 'w-full! h-(--progress-value) transition-[height] data-indeterminate:h-full',
        value: 'flex-col justify-end h-(--progress-value) min-h-fit transition-[height]'
      }
    },
    inverted: {
      true: {
        value: 'self-end'
      }
    }
  },
  compoundVariants: [{
    inverted: true,
    orientation: 'horizontal',
    class: {
      indicator: 'ms-auto',
      step: 'text-start',
      value: 'flex-row-reverse'
    }
  }, {
    inverted: true,
    orientation: 'vertical',
    class: {
      indicator: 'mt-auto',
      steps: 'items-start',
      value: 'flex-col-reverse'
    }
  }, {
    orientation: 'horizontal',
    animation: 'carousel',
    class: {
      indicator: 'motion-safe:data-indeterminate:animate-[carousel_2s_linear_infinite] motion-safe:data-indeterminate:rtl:animate-[carousel-rtl_2s_linear_infinite]'
    }
  }, {
    orientation: 'vertical',
    animation: 'carousel',
    class: {
      indicator: 'motion-safe:data-indeterminate:animate-[carousel-vertical_2s_linear_infinite]'
    }
  }, {
    orientation: 'horizontal',
    animation: 'carousel-inverse',
    class: {
      indicator: 'motion-safe:data-indeterminate:animate-[carousel-inverse_2s_linear_infinite] motion-safe:data-indeterminate:rtl:animate-[carousel-inverse-rtl_2s_linear_infinite]'
    }
  }, {
    orientation: 'vertical',
    animation: 'carousel-inverse',
    class: {
      indicator: 'motion-safe:data-indeterminate:animate-[carousel-inverse-vertical_2s_linear_infinite]'
    }
  }, {
    orientation: 'horizontal',
    animation: 'swing',
    class: {
      indicator: 'motion-safe:data-indeterminate:animate-[swing_2s_var(--ease-in-out)_infinite]'
    }
  }, {
    orientation: 'vertical',
    animation: 'swing',
    class: {
      indicator: 'motion-safe:data-indeterminate:animate-[swing-vertical_2s_var(--ease-in-out)_infinite]'
    }
  }, {
    orientation: 'horizontal',
    animation: 'elastic',
    class: {
      indicator: 'relative motion-safe:data-indeterminate:animate-[elastic_2s_var(--ease-in-out)_infinite]'
    }
  }, {
    orientation: 'vertical',
    animation: 'elastic',
    class: {
      indicator: 'relative motion-safe:data-indeterminate:animate-[elastic-vertical_2s_var(--ease-in-out)_infinite]'
    }
  }],
  defaultVariants: {
    animation: 'carousel',
    color: 'primary',
    size: 'md',
    orientation: 'horizontal'
  }
})
