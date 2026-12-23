import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  // The `soft` and `subtle` prompt and the queue float over the messages: half the
  // page color under the tint keeps them as covering as an opaque tint at 50% was
  slots: {
    root: 'relative flex flex-col items-stretch gap-2 px-2.5 py-2 w-full rounded-lg isolate before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:backdrop-blur-sm mt-(--chat-prompt-queue-height)',
    header: 'flex items-center gap-1.5',
    files: 'flex flex-wrap items-center gap-1.5 mt-0.5',
    queue: 'absolute bottom-full inset-x-[max(--spacing(2.5),calc(var(--ui-radius)*2))] -z-1 flex flex-col px-1 rounded-t-lg border border-b-0 border-default bg-default/50 bg-linear-to-b from-tint to-tint backdrop-blur-sm overflow-hidden',
    queueTrigger: 'group/queue-trigger flex items-center gap-1.5 w-full p-1.5 text-xs font-medium text-muted hover:text-default outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:-outline-offset-(--ui-focus-width) rounded-md',
    queueTriggerIcon: 'shrink-0 size-4 group-data-open/queue-trigger:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    queueCount: 'text-faint tabular-nums',
    queueList: 'flex flex-col max-h-60 overflow-y-auto pb-1',
    queueItem: 'group/queue flex items-center gap-2 h-7 ps-2 pe-0.5 rounded-sm hover:bg-tint',
    queueItemLeading: 'shrink-0 size-3 rounded-full ring ring-strong',
    queueItemLabel: 'flex-1 min-w-0 truncate text-sm text-default',
    queueItemActions: 'flex items-center shrink-0 [@media(hover:hover)]:opacity-0 group-hover/queue:opacity-100 group-focus-within/queue:opacity-100 transition-opacity ease-out',
    // The prompt keeps the larger text of a field on every breakpoint
    body: 'items-start gap-1.5 [--ui-control-text-step:0.125rem]',
    footer: 'flex items-center justify-between gap-1.5',
    base: 'px-0'
  },
  variants: {
    color: colorVariant({ root: '' }),
    variant: {
      outline: {
        root: 'bg-default/75 ring ring-default outline-accent-focus has-[textarea:focus-visible]:outline-(length:--ui-focus-width) has-[textarea:focus-visible]:ring-accent has-[[contenteditable]:focus-visible]:outline-(length:--ui-focus-width) has-[[contenteditable]:focus-visible]:ring-accent',
        queue: 'bottom-[calc(100%+1px)]'
      },
      // Highlight the prompt like a focused input when the text surface (native textarea or editor's contenteditable) is focused, without reacting to header/footer controls.
      soft: {
        root: 'bg-default/50 bg-linear-to-b from-tint to-tint outline-accent-focus has-[textarea:focus-visible]:outline-(length:--ui-focus-width) has-[[contenteditable]:focus-visible]:outline-(length:--ui-focus-width)',
        queue: 'border-0'
      },
      subtle: {
        root: 'bg-default/50 bg-linear-to-b from-tint to-tint ring ring-default outline-accent-focus has-[textarea:focus-visible]:outline-(length:--ui-focus-width) has-[textarea:focus-visible]:ring-accent has-[[contenteditable]:focus-visible]:outline-(length:--ui-focus-width) has-[[contenteditable]:focus-visible]:ring-accent',
        queue: 'bottom-[calc(100%+1px)]'
      },
      naked: {
        root: ''
      }
    }
  },
  defaultVariants: {
    color: 'primary',
    variant: 'outline'
  }
})
