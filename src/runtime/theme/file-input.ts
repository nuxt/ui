import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative flex flex-col',
    // The box: the drop zone, or a plain box without `dropzone`. The trigger covers it, so its focus shows on the box
    // Takes the look of a form error while its trigger has UI SDK's `data-invalid`
    dropzone: 'relative w-full flex-1 bg-default border border-default flex flex-col gap-2 items-stretch justify-center rounded-lg transition-[background] ease-out has-[>[data-slot=file-input-trigger]:focus-visible]:border-accent data-drag-reject:border-error has-[>[data-invalid]]:border-error has-[>[data-invalid]]:[--ui-accent:var(--ui-error)]',
    // A button stretched over the box, so a click anywhere in it opens the picker. Its name is the label, read by screen readers only
    trigger: 'absolute inset-0 rounded-[inherit] outline-accent-focus focus-visible:outline-(length:--ui-focus-width) disabled:cursor-not-allowed',
    wrapper: 'flex flex-col items-center justify-center text-center',
    icon: 'shrink-0',
    avatar: 'shrink-0',
    label: 'font-medium text-default mt-2',
    description: 'text-muted mt-1',
    actions: 'relative flex flex-wrap gap-1.5 shrink-0 mt-4',
    list: '',
    item: 'relative outline-accent-focus focus-visible:outline-(length:--ui-focus-width)',
    fileLeadingAvatar: 'shrink-0',
    fileWrapper: 'flex flex-col min-w-0',
    fileName: 'text-default truncate',
    fileSize: 'text-muted truncate',
    itemRemove: ''
  },
  variants: {
    color: colorVariant({ root: '' }),
    variant: {
      area: {
        wrapper: 'px-4 py-3',
        dropzone: 'p-4'
      },
      button: {
        dropzone: 'p-(--ui-control-py)'
      }
    },
    // The label, the description and the file rows stack lines, so they read the
    // reading line, and the padding gives back the difference
    size: {
      xs: {
        root: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:calc(var(--ui-control-py-xs)-(var(--ui-control-text-xs--leading)-var(--ui-control-text-xs--line-height))/2)] [--ui-control-gap:var(--ui-control-gap-xs)] [--ui-control-icon-size:var(--ui-control-icon-size-xs)]',
        dropzone: 'text-(length:--ui-control-text-xs)/(--ui-control-text-xs--leading)',
        icon: 'size-(--ui-control-icon-size)',
        item: 'text-xs px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap)',
        fileWrapper: 'flex-row gap-1'
      },
      sm: {
        root: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:calc(var(--ui-control-py-sm)-(var(--ui-control-text-sm--leading)-var(--ui-control-text-sm--line-height))/2)] [--ui-control-gap:var(--ui-control-gap-sm)] [--ui-control-icon-size:var(--ui-control-icon-size-sm)]',
        dropzone: 'text-(length:--ui-control-text-sm)/(--ui-control-text-sm--leading)',
        icon: 'size-(--ui-control-icon-size)',
        item: 'text-xs px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap)',
        fileWrapper: 'flex-row gap-1'
      },
      md: {
        root: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:calc(var(--ui-control-py-md)-(var(--ui-control-text-md--leading)-var(--ui-control-text-md--line-height))/2)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)]',
        dropzone: 'text-(length:--ui-control-text-md)/(--ui-control-text-md--leading)',
        icon: 'size-(--ui-control-icon-size)',
        item: 'text-xs px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap)'
      },
      lg: {
        root: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:calc(var(--ui-control-py-lg)-(var(--ui-control-text-lg--leading)-var(--ui-control-text-lg--line-height))/2)] [--ui-control-gap:var(--ui-control-gap-lg)] [--ui-control-icon-size:var(--ui-control-icon-size-lg)]',
        dropzone: 'text-(length:--ui-control-text-lg)/(--ui-control-text-lg--leading)',
        icon: 'size-(--ui-control-icon-size)',
        item: 'text-sm px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap)',
        fileSize: 'text-xs'
      },
      xl: {
        root: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:calc(var(--ui-control-py-xl)-(var(--ui-control-text-xl--leading)-var(--ui-control-text-xl--line-height))/2)] [--ui-control-gap:var(--ui-control-gap-xl)] [--ui-control-icon-size:var(--ui-control-icon-size-xl)]',
        dropzone: 'text-(length:--ui-control-text-xl)/(--ui-control-text-xl--leading)',
        icon: 'size-(--ui-control-icon-size)',
        item: 'text-sm px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap)'
      }
    },
    layout: {
      list: {
        root: 'gap-2 items-start',
        list: 'flex flex-col w-full gap-2',
        item: 'min-w-0 flex items-center border border-default rounded-md w-full',
        itemRemove: 'ms-auto -my-(--ui-control-py) -me-(--ui-control-py)'
      },
      grid: {
        fileWrapper: 'hidden',
        fileLeadingAvatar: 'size-full rounded-lg',
        // The solid remove sits on the corner as a badge, its icon alone
        itemRemove: 'absolute -top-1.5 -inset-e-1.5 p-0 rounded-full border-2 border-bg'
      }
    },
    position: {
      inside: '',
      outside: ''
    },
    dropzone: {
      true: { dropzone: 'border-dashed data-dragging:bg-tint' }
    },
    interactive: {
      true: ''
    },
    highlight: {
      true: { dropzone: 'border-accent' }
    },
    multiple: {
      true: ''
    },
    disabled: {
      true: { dropzone: 'cursor-not-allowed opacity-(--ui-disabled-opacity)' }
    }
  },
  compoundVariants: [{
    layout: 'grid',
    multiple: true,
    class: {
      list: 'grid grid-cols-2 md:grid-cols-3 gap-4 w-full',
      item: 'p-0 aspect-square'
    }
  }, {
    layout: 'grid',
    multiple: false,
    class: {
      item: 'absolute inset-0 p-0'
    }
  }, {
    interactive: true,
    disabled: false,
    class: { dropzone: 'hover:bg-tint' }
  }],
  defaultVariants: {
    color: 'primary',
    variant: 'area',
    size: 'md',
    dropzone: true,
    interactive: true
  }
})
