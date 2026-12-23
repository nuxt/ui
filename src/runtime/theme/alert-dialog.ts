import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    backdrop: 'fixed inset-0 bg-backdrop',
    // In the top layer, where `inset-0` is the screen, and centered by its auto margins
    content: 'fixed inset-0 m-auto h-fit w-[calc(100vw-2rem)] max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-4rem)] flex flex-col bg-overlay divide-y divide-default overflow-hidden rounded-lg shadow-lg ring ring-default focus:outline-none',
    header: 'group/header flex items-center gap-1.5 px-(--ui-gutter) py-4 min-h-(--ui-header-height) has-[>[data-slot$=-wrapper]>[data-slot$=-description]]:py-[calc((var(--ui-header-height)-1lh-1px)/2)]',
    wrapper: 'min-w-0 flex-1',
    body: 'flex-1 p-(--ui-gutter) overflow-y-auto',
    footer: 'flex items-center justify-end gap-1.5 px-(--ui-gutter) py-4',
    title: 'text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold))',
    description: 'mt-1 text-muted text-sm',
    actions: 'flex items-center gap-1.5 shrink-0 ms-auto min-h-lh group-has-[>[data-slot$=-wrapper]>[data-slot$=-description]]/header:self-start',
    cancel: '',
    confirm: ''
  },
  variants: {
    // With the `content` slot, the title and description only name the alert dialog
    content: {
      true: {
        title: 'sr-only',
        description: 'sr-only'
      }
    },
    // The alert dialog stays mounted until these transitions end. Reduced motion keeps the fade and drops the scale.
    transition: {
      true: {
        backdrop: 'transition-opacity duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0',
        content: 'transition-[opacity,scale] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95'
      }
    },
    // Kept out of the top layer with `content.inline`, it sits in its nearest positioned parent, like a frame
    inline: {
      true: {
        backdrop: 'absolute',
        content: 'absolute'
      }
    },
    // How wide the alert dialog grows
    size: {
      xs: {
        content: 'max-w-sm'
      },
      sm: {
        content: 'max-w-md'
      },
      md: {
        content: 'max-w-lg'
      },
      lg: {
        content: 'max-w-2xl'
      },
      xl: {
        content: 'max-w-4xl'
      }
    }
  },
  // `transition` is on unless turned off, for the alert dialog and for its parts
  defaultVariants: {
    size: 'md',
    transition: true
  }
})
