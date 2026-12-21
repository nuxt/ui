import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    // UI SDK sets its opacity as the drawer moves
    backdrop: 'fixed inset-0 bg-backdrop',
    // UI SDK places it in a full screen flex viewport at the edge of `data-side`, the physical side, which stretches it along that edge, and moves it with `translate`.
    // A drawer opened from inside it pushes it back with `--drawer-stack`, so it peeks out above, `after` covers the edge while it springs past it.
    content: 'group/drawer relative flex flex-col bg-overlay divide-y divide-default ring ring-default shadow-lg focus:outline-none scale-[calc(1-var(--drawer-stack,0)*0.05)] data-[side=top]:top-[calc(var(--drawer-stack,0)*1rem)] data-[side=bottom]:top-[calc(var(--drawer-stack,0)*-1rem)] data-[side=left]:left-[calc(var(--drawer-stack,0)*1rem)] data-[side=right]:left-[calc(var(--drawer-stack,0)*-1rem)] data-nested-open:brightness-95 after:pointer-events-none after:absolute after:bg-inherit data-[side=top]:w-full data-[side=top]:max-h-[96%] data-[side=top]:origin-bottom data-[side=bottom]:w-full data-[side=bottom]:max-h-[96%] data-[side=bottom]:origin-top data-[side=left]:w-full data-[side=left]:origin-right data-[side=right]:w-full data-[side=right]:origin-left',
    // A grip of our own, or with snap points UI SDK's handle, a button that moves between them
    handle: 'absolute z-1 shrink-0 rounded-full border-0 bg-border-strong opacity-70 cursor-grab active:cursor-grabbing transition-opacity hover:opacity-100 focus-visible:opacity-100 outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-2 before:absolute before:-inset-3 group-data-[side=top]/drawer:bottom-2 group-data-[side=top]/drawer:inset-x-0 group-data-[side=top]/drawer:mx-auto group-data-[side=top]/drawer:w-12 group-data-[side=top]/drawer:h-1.5 group-data-[side=bottom]/drawer:top-2 group-data-[side=bottom]/drawer:inset-x-0 group-data-[side=bottom]/drawer:mx-auto group-data-[side=bottom]/drawer:w-12 group-data-[side=bottom]/drawer:h-1.5 group-data-[side=left]/drawer:right-2 group-data-[side=left]/drawer:inset-y-0 group-data-[side=left]/drawer:my-auto group-data-[side=left]/drawer:h-12 group-data-[side=left]/drawer:w-1.5 group-data-[side=right]/drawer:left-2 group-data-[side=right]/drawer:inset-y-0 group-data-[side=right]/drawer:my-auto group-data-[side=right]/drawer:h-12 group-data-[side=right]/drawer:w-1.5',
    // With a description, the title line sits where it would alone, so the close stays on it
    header: 'group/header flex items-center gap-1.5 px-(--ui-gutter) py-4 min-h-(--ui-header-height) has-[>[data-slot$=-wrapper]>[data-slot$=-description]]:py-[calc((var(--ui-header-height)-1lh-1px)/2)]',
    wrapper: 'min-w-0 flex-1',
    body: 'flex-1 min-h-0 p-(--ui-gutter) overflow-y-auto',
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
    // With the `content` slot, the title and description only name the drawer
    content: {
      true: {
        title: 'sr-only',
        description: 'sr-only'
      }
    },
    // Away from the edges of the screen, or against the edge it comes from
    inset: {
      true: {
        content: 'm-4 rounded-lg overflow-hidden after:hidden data-[side=top]:w-[calc(100%-2rem)] data-[side=top]:max-h-[calc(100%-2rem)] data-[side=bottom]:w-[calc(100%-2rem)] data-[side=bottom]:max-h-[calc(100%-2rem)] data-[side=left]:h-[calc(100%-2rem)] data-[side=right]:h-[calc(100%-2rem)]'
      },
      false: {
        content: 'data-[side=top]:rounded-b-lg data-[side=top]:after:inset-x-0 data-[side=top]:after:bottom-full data-[side=top]:after:h-12 data-[side=bottom]:rounded-t-lg data-[side=bottom]:pb-[env(safe-area-inset-bottom)] data-[side=bottom]:after:inset-x-0 data-[side=bottom]:after:top-full data-[side=bottom]:after:h-12 data-[side=left]:rounded-r-lg data-[side=left]:after:inset-y-0 data-[side=left]:after:right-full data-[side=left]:after:w-12 data-[side=right]:rounded-l-lg data-[side=right]:after:inset-y-0 data-[side=right]:after:left-full data-[side=right]:after:w-12'
      }
    },
    // A snap point can't make the drawer larger than it is, so with snap points it takes the most room it can
    snapPoints: {
      true: {
        content: 'data-[side=top]:h-full data-[side=bottom]:h-full data-[side=left]:w-full data-[side=right]:w-full'
      }
    },
    // How wide the drawer grows from the left or the right
    size: {
      xs: {
        content: 'data-[side=left]:max-w-sm data-[side=right]:max-w-sm'
      },
      sm: {
        content: 'data-[side=left]:max-w-md data-[side=right]:max-w-md'
      },
      md: {
        content: 'data-[side=left]:max-w-lg data-[side=right]:max-w-lg'
      },
      lg: {
        content: 'data-[side=left]:max-w-2xl data-[side=right]:max-w-2xl'
      },
      xl: {
        content: 'data-[side=left]:max-w-4xl data-[side=right]:max-w-4xl'
      }
    }
  },
  defaultVariants: {
    size: 'md',
    inset: false,
    title: true
  }
})
