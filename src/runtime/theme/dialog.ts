import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    backdrop: 'fixed inset-0 bg-backdrop',
    // With `scrollable`, the viewport covers the screen and scrolls the dialog over the page. As a sheet, UI SDK places it.
    viewport: 'data-[presentation=dialog]:fixed data-[presentation=dialog]:inset-0 data-[presentation=dialog]:flex data-[presentation=dialog]:overflow-y-auto data-[presentation=dialog]:overscroll-contain data-[presentation=dialog]:p-4 sm:data-[presentation=dialog]:py-8',
    // In the top layer, where `inset-0` is the screen. As a sheet, UI SDK places it at the bottom edge.
    content: 'fixed inset-0 flex flex-col bg-overlay divide-y divide-default focus:outline-none data-[presentation=sheet]:inset-auto data-[presentation=sheet]:my-0 data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] data-viewport:data-[presentation=dialog]:relative data-viewport:data-[presentation=dialog]:shrink-0 data-viewport:data-[presentation=dialog]:max-h-none',
    // With a description, the title line sits where it would alone, so the close stays on it
    header: 'group/header flex items-center gap-1.5 px-(--ui-gutter) py-4 min-h-(--ui-header-height) has-[>[data-slot$=-wrapper]>[data-slot$=-description]]:py-[calc((var(--ui-header-height)-1lh-1px)/2)]',
    wrapper: 'min-w-0 flex-1',
    body: 'flex-1 p-(--ui-gutter) overflow-y-auto',
    footer: 'flex items-center gap-1.5 px-(--ui-gutter) py-4',
    title: 'text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold))',
    description: 'mt-1 text-muted text-sm',
    actions: 'flex items-center gap-1.5 shrink-0 ms-auto min-h-lh group-has-[>[data-slot$=-wrapper]>[data-slot$=-description]]/header:self-start',
    close: '-my-(--ui-control-py) -me-(--ui-control-py)'
  },
  variants: {
    // A header with only the close keeps it on the title line but drops its divider and bottom padding
    title: {
      false: {
        header: 'min-h-0 py-[calc((var(--ui-header-height)-1lh-1px)/2)_0] border-b-0'
      }
    },
    // With the `content` slot, the title and description only name the dialog
    content: {
      true: {
        title: 'sr-only',
        description: 'sr-only'
      }
    },
    // The dialog stays mounted until these transitions end. Reduced motion keeps the fade and drops the scale.
    transition: {
      true: {
        backdrop: 'transition-opacity duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0',
        content: 'transition-[opacity,scale] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 data-[presentation=sheet]:transition-none'
      }
    },
    // Kept out of the top layer with `content.inline`, it sits in its nearest positioned parent, like a frame
    inline: {
      true: {
        backdrop: 'absolute',
        viewport: 'data-[presentation=dialog]:absolute',
        content: 'absolute'
      }
    },
    // How wide the dialog grows. Fullscreen comes after and lifts the limit.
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
    },
    fullscreen: {
      true: {
        content: 'size-full max-w-none max-h-none'
      },
      // Centered by its auto margins, as wide as the screen allows, and its body scrolls
      false: {
        content: 'm-auto h-fit w-[calc(100vw-2rem)] max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-4rem)] overflow-hidden rounded-lg shadow-lg ring ring-default'
      }
    }
  },
  // `transition` and `title` are on unless turned off, for the dialog and for its parts
  defaultVariants: {
    size: 'md',
    transition: true,
    title: true
  }
})
