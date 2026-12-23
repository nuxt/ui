import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'group/attachment relative flex min-w-0 max-w-full w-fit shrink-0',
    leading: 'relative flex items-center justify-center shrink-0 aspect-square overflow-hidden rounded-lg bg-soft text-muted',
    leadingIcon: 'absolute shrink-0',
    image: 'size-full object-cover',
    wrapper: 'min-w-0 flex-1',
    name: 'block truncate font-medium text-strong',
    description: 'block truncate text-xs text-muted',
    remove: 'shrink-0'
  },
  variants: {
    size: {
      xs: {
        root: 'gap-1 p-1 rounded-lg text-xs data-[orientation=vertical]:w-20 data-[variant=thumbnail]:w-10',
        leading: 'w-7 rounded-md',
        leadingIcon: 'size-3.5',
        description: 'text-[0.625rem]/3'
      },
      sm: {
        root: 'gap-1.5 p-1.5 text-xs data-[orientation=vertical]:w-24 data-[variant=thumbnail]:w-12',
        leading: 'w-8',
        leadingIcon: 'size-4'
      },
      md: {
        root: 'gap-2 p-2 text-sm data-[orientation=vertical]:w-30 data-[variant=thumbnail]:w-14',
        leading: 'w-10',
        leadingIcon: 'size-5',
        description: 'mt-0.5'
      },
      lg: {
        root: 'gap-2.5 p-2.5 text-sm data-[orientation=vertical]:w-36 data-[variant=thumbnail]:w-20',
        leading: 'w-12',
        leadingIcon: 'size-6',
        description: 'mt-0.5'
      },
      xl: {
        root: 'gap-3 p-3 text-base data-[orientation=vertical]:w-44 data-[variant=thumbnail]:w-30',
        leading: 'w-14 rounded-xl',
        leadingIcon: 'size-7',
        description: 'mt-0.5 text-sm'
      }
    },
    orientation: {
      horizontal: {
        root: 'items-center min-w-40 pe-2.5',
        remove: '-my-(--ui-control-py) -me-(--ui-control-py)'
      },
      vertical: {
        root: 'flex-col',
        leading: 'w-full',
        leadingIcon: 'size-6',
        wrapper: 'px-1',
        // Without insets it starts at the padding, over the corner of the leading
        remove: 'absolute self-end m-1 rounded-full bg-default/75 backdrop-blur-xs'
      }
    },
    variant: {
      card: {
        root: 'rounded-xl border border-default bg-default'
      },
      thumbnail: {
        root: 'p-0 min-w-0',
        leading: 'w-full outline -outline-offset-1 outline-default',
        wrapper: 'contents',
        name: 'sr-only',
        description: 'sr-only',
        // The solid remove sits on the corner as a badge, its icon alone
        remove: 'absolute -top-1.5 -inset-e-1.5 m-0 p-0 rounded-full ring-2 ring-bg [@media(hover:hover)]:opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 transition-opacity ease-out'
      }
    },
    status: {
      idle: '',
      uploading: {
        leading: 'has-data-[slot=chat-attachment-image]:text-strong',
        leadingIcon: 'animate-spin',
        image: 'opacity-50'
      },
      error: {
        root: '[--ui-accent:var(--ui-error)] border-accent-strong',
        leading: 'bg-accent-soft text-error outline-accent-strong',
        image: 'opacity-50',
        description: 'text-error'
      }
    }
  },
  defaultVariants: {
    size: 'md',
    orientation: 'horizontal',
    status: 'idle',
    variant: 'card'
  }
})
