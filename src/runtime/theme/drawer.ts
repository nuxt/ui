import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    overlay: 'fixed inset-0 bg-backdrop data-[state=open]:animate-[fade-in_300ms_var(--ease-out)] data-[state=closed]:animate-[fade-out_300ms_var(--ease-out)]',
    // The component sets `--drawer-stack*` and `--drawer-own-width`, reka-ui sets `--drawer-swipe-*` and
    // `--drawer-snap-point-offset`, which it registers as non-inherited, so `--snap-offset` passes it down,
    // negative on top drawers.
    content: 'group/drawer fixed bg-overlay ring ring-default flex focus:outline-none [interpolate-size:allow-keywords] transition-[translate,scale,height,width,filter,clip-path] duration-300 ease-out data-swiping:duration-0 data-swiping:cursor-grabbing [--bleed:3rem] [--snap-offset:var(--drawer-snap-point-offset,0px)] [--stack:max(0,calc(var(--drawer-stack,0)-var(--drawer-swipe-progress,0)))] scale-[calc(1-var(--stack)*0.05)] data-stacked:brightness-95 data-stacked:overflow-hidden after:pointer-events-none after:absolute after:bg-inherit',
    handle: 'relative flex shrink-0 before:absolute cursor-grab active:cursor-grabbing group-data-swiping/drawer:cursor-grabbing transition-opacity ease-out group-data-stacked/drawer:opacity-0 after:shrink-0 after:rounded-full after:bg-border-strong after:opacity-70 after:transition-opacity after:ease-out hover:after:opacity-100 active:after:opacity-100',
    // Fades back in once the drawer has grown back, so nothing moves while visible.
    container: 'w-full flex-1 min-h-0 flex flex-col gap-4 p-(--ui-gutter) overflow-y-auto transition-opacity duration-300 ease-out delay-200 group-data-stacked/drawer:opacity-0 group-data-stacked/drawer:delay-0 group-data-stacked/drawer:duration-100',
    // Its title sits as far from the top as in a Modal header
    header: 'group/header flex items-center gap-1.5 -mt-[calc(var(--ui-gutter)-(var(--ui-header-height)-1lh-1px)/2)]',
    wrapper: 'min-w-0 flex-1',
    title: 'text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold))',
    description: 'mt-1 text-muted text-sm',
    actions: 'flex items-center gap-1.5 shrink-0 ms-auto min-h-lh group-has-[>[data-slot$=-wrapper]>[data-slot$=-description]]/header:self-start',
    body: 'flex-1',
    footer: 'flex flex-col gap-1.5',
    close: '-my-(--ui-control-py) -me-(--ui-control-py)'
  },
  variants: {
    side: {
      top: {
        content: 'inset-x-0 top-0 origin-bottom rounded-b-lg h-(--drawer-content-height,auto) data-stacked:h-(--drawer-stack-height) max-h-[96%] flex-col-reverse translate-y-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)+var(--stack)*1rem)] after:inset-x-0 after:bottom-full after:h-(--bleed) data-[state=open]:animate-[slide-in-from-top_300ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-top_300ms_var(--ease-out)]',
        handle: 'w-full justify-center pb-2 before:inset-x-0 before:bottom-0 before:-top-4 after:w-12 after:h-1.5',
        container: '-mt-(--snap-offset,0px)'
      },
      end: {
        content: 'inset-y-0 inset-e-0 origin-left rtl:origin-right rounded-s-lg max-w-[calc(100%-2rem)] flex-row [--stack-shift:calc(var(--drawer-own-width,0px)-var(--drawer-stack-width,0px))] translate-x-[calc(var(--drawer-swipe-movement-x,0px)-var(--stack)*1rem+var(--stack-shift))] rtl:translate-x-[calc(var(--drawer-swipe-movement-x,0px)+var(--stack)*1rem-var(--stack-shift))] data-stacked:[clip-path:inset(-1rem_max(0px,var(--stack-shift))_-1rem_-1rem)] rtl:data-stacked:[clip-path:inset(-1rem_-1rem_-1rem_max(0px,var(--stack-shift)))] after:inset-y-0 after:inset-s-full after:w-(--bleed) data-[state=open]:animate-[slide-in-from-right_300ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-right_300ms_var(--ease-out)] rtl:data-[state=open]:animate-[slide-in-from-left_300ms_var(--ease-out)] rtl:data-[state=closed]:animate-[slide-out-to-left_300ms_var(--ease-out)]',
        handle: 'h-full items-center ps-2 before:inset-y-0 before:inset-s-0 before:-inset-e-4 after:h-12 after:w-1.5'
      },
      bottom: {
        content: 'inset-x-0 bottom-0 origin-top rounded-t-lg h-(--drawer-content-height,auto) data-stacked:h-(--drawer-stack-height) max-h-[96%] flex-col translate-y-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)-var(--stack)*1rem)] after:inset-x-0 after:top-full after:h-(--bleed) data-[state=open]:animate-[slide-in-from-bottom_300ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-bottom_300ms_var(--ease-out)]',
        handle: 'w-full justify-center pt-2 before:inset-x-0 before:top-0 before:-bottom-4 after:w-12 after:h-1.5',
        container: 'mb-(--snap-offset,0px)'
      },
      start: {
        content: 'inset-y-0 inset-s-0 origin-right rtl:origin-left rounded-e-lg max-w-[calc(100%-2rem)] flex-row-reverse [--stack-shift:calc(var(--drawer-own-width,0px)-var(--drawer-stack-width,0px))] translate-x-[calc(var(--drawer-swipe-movement-x,0px)+var(--stack)*1rem-var(--stack-shift))] rtl:translate-x-[calc(var(--drawer-swipe-movement-x,0px)-var(--stack)*1rem+var(--stack-shift))] data-stacked:[clip-path:inset(-1rem_-1rem_-1rem_max(0px,var(--stack-shift)))] rtl:data-stacked:[clip-path:inset(-1rem_max(0px,var(--stack-shift))_-1rem_-1rem)] after:inset-y-0 after:inset-e-full after:w-(--bleed) data-[state=open]:animate-[slide-in-from-left_300ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-left_300ms_var(--ease-out)] rtl:data-[state=open]:animate-[slide-in-from-right_300ms_var(--ease-out)] rtl:data-[state=closed]:animate-[slide-out-to-right_300ms_var(--ease-out)]',
        handle: 'h-full items-center pe-2 before:inset-y-0 before:inset-e-0 before:-inset-s-4 after:h-12 after:w-1.5'
      }
    },
    inset: {
      true: {
        // `--initial-transform` makes the `slide-*` keyframes travel past the margin. With snap points, the
        // popup is clipped at the snap line so the visible part keeps its margin and corners, `after` draws the ring there.
        content: 'm-4 max-h-[calc(100%-2rem)] rounded-lg overflow-hidden [--bleed:0px] [--initial-transform:calc(100%+1.5rem)] [clip-path:inset(calc(max(0px,-1*var(--snap-clip))-1px)_-1px_calc(max(0px,var(--snap-clip))-1px)_-1px_round_calc(var(--radius-lg)+1px))] after:content-none after:top-[max(0px,-1*var(--snap-clip))] after:bottom-[max(0px,var(--snap-clip))] after:h-auto after:rounded-[inherit] after:bg-transparent after:[box-shadow:inherit]'
      }
    },
    snapPoints: {
      true: {
        // Follows the swipe so the visible part grows and shrinks from its top edge, like without `inset`.
        content: `[--drawer-content-height:100%] [--snap-clip:calc(var(--snap-offset)+var(--drawer-swipe-movement-y,0px))] after:content-['']`
      }
    }
  }
})
