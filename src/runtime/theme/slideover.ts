import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    overlay: 'fixed inset-0 bg-backdrop',
    content: 'fixed bg-overlay divide-y divide-default sm:ring ring-default sm:shadow-lg flex flex-col focus:outline-none',
    // With a description, the title line sits where it would alone, so the close stays on it
    header: 'group/header flex items-center gap-1.5 px-(--ui-gutter) py-4 min-h-(--ui-header-height) has-[>[data-slot$=-wrapper]>[data-slot$=-description]]:py-[calc((var(--ui-header-height)-1lh-1px)/2)]',
    wrapper: 'min-w-0 flex-1',
    body: 'flex-1 overflow-y-auto p-(--ui-gutter)',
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
    side: {
      top: {
        content: ''
      },
      end: {
        content: 'sm:max-w-md'
      },
      bottom: {
        content: ''
      },
      start: {
        content: 'sm:max-w-md'
      }
    },
    inset: {
      true: {
        content: 'rounded-lg'
      }
    },
    transition: {
      true: {
        overlay: 'data-[state=open]:animate-[fade-in_200ms_var(--ease-out)] data-[state=closed]:animate-[fade-out_200ms_var(--ease-out)]'
      }
    }
  },
  compoundVariants: [{
    side: 'top',
    inset: true,
    class: {
      content: 'max-h-[calc(100%-2rem)] inset-x-4 top-4'
    }
  }, {
    side: 'top',
    inset: false,
    class: {
      content: 'max-h-full inset-x-0 top-0'
    }
  }, {
    side: 'end',
    inset: true,
    class: {
      content: 'w-[calc(100%-2rem)] inset-y-4 inset-e-4'
    }
  }, {
    side: 'end',
    inset: false,
    class: {
      content: 'w-full inset-y-0 inset-e-0'
    }
  }, {
    side: 'bottom',
    inset: true,
    class: {
      content: 'max-h-[calc(100%-2rem)] inset-x-4 bottom-4'
    }
  }, {
    side: 'bottom',
    inset: false,
    class: {
      content: 'max-h-full inset-x-0 bottom-0'
    }
  }, {
    side: 'start',
    inset: true,
    class: {
      content: 'w-[calc(100%-2rem)] inset-y-4 inset-s-4'
    }
  }, {
    side: 'start',
    inset: false,
    class: {
      content: 'w-full inset-y-0 inset-s-0'
    }
  }, {
    transition: true,
    side: 'top',
    class: {
      content: 'data-[state=open]:animate-[slide-in-from-top_200ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-top_200ms_var(--ease-out)]'
    }
  }, {
    transition: true,
    side: 'end',
    class: {
      content: 'data-[state=open]:animate-[slide-in-from-right_200ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-right_200ms_var(--ease-out)] rtl:data-[state=open]:animate-[slide-in-from-left_200ms_var(--ease-out)] rtl:data-[state=closed]:animate-[slide-out-to-left_200ms_var(--ease-out)]'
    }
  }, {
    transition: true,
    side: 'bottom',
    class: {
      content: 'data-[state=open]:animate-[slide-in-from-bottom_200ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-bottom_200ms_var(--ease-out)]'
    }
  }, {
    transition: true,
    side: 'start',
    class: {
      content: 'data-[state=open]:animate-[slide-in-from-left_200ms_var(--ease-out)] data-[state=closed]:animate-[slide-out-to-left_200ms_var(--ease-out)] rtl:data-[state=open]:animate-[slide-in-from-right_200ms_var(--ease-out)] rtl:data-[state=closed]:animate-[slide-out-to-right_200ms_var(--ease-out)]'
    }
  }]
})
