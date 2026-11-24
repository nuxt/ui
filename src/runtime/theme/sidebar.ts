import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'peer [--sidebar-width:16rem] [--sidebar-width-icon:4rem]',
    gap: 'relative w-(--sidebar-width) bg-transparent',
    container: 'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) data-peek:z-30',
    inner: 'flex size-full flex-col overflow-hidden divide-y divide-default',
    // With a description, the title line sits where it would alone, so the close stays on it
    header: 'group/header flex items-center gap-1.5 overflow-hidden px-4 min-h-(--ui-header-height) has-[>[data-slot$=-wrapper]>[data-slot$=-description]]:py-[calc((var(--ui-header-height)-1lh-1px)/2)]',
    wrapper: 'min-w-0 flex-1',
    title: 'text-strong font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold)) truncate',
    description: 'mt-1 text-muted text-sm truncate',
    actions: 'flex items-center gap-1.5 shrink-0 ms-auto min-h-lh group-has-[>[data-slot$=-wrapper]>[data-slot$=-description]]/header:self-start',
    close: '-my-(--ui-control-py) -me-(--ui-control-py)',
    body: 'flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4',
    footer: 'flex items-center gap-1.5 overflow-hidden p-4',
    rail: 'absolute inset-y-0 z-20 hidden w-4 after:absolute after:inset-y-0 after:left-1/2 after:w-px hover:after:bg-(--ui-border-strong) after:transition-colors'
  },
  variants: {
    // A header with only the close keeps it on the title line but drops its divider and bottom padding
    title: {
      false: {
        header: 'min-h-0 py-[calc((var(--ui-header-height)-1lh-1px)/2)_0] border-b-0'
      }
    },
    transition: {
      true: {
        gap: 'transition-[width] duration-200 ease-out motion-reduce:transition-none',
        container: 'transition-[inset-inline-start,inset-inline-end,width] duration-200 ease-out motion-reduce:transition-none'
      }
    },
    peek: {
      true: {
        gap: 'transition-none'
      }
    },
    breakpoint: {
      'sm': {
        container: 'sm:flex',
        rail: 'sm:flex'
      },
      'md': {
        container: 'md:flex',
        rail: 'md:flex'
      },
      'lg': {
        container: 'lg:flex',
        rail: 'lg:flex'
      },
      'xl': {
        container: 'xl:flex',
        rail: 'xl:flex'
      },
      '2xl': {
        container: '2xl:flex',
        rail: '2xl:flex'
      }
    },
    side: {
      left: {
        container: 'inset-s-0 border-e border-default',
        rail: 'inset-e-0 translate-x-1/2 rtl:-translate-x-1/2'
      },
      right: {
        container: 'inset-e-0 border-s border-default',
        rail: '-inset-s-px -translate-x-1/2 rtl:translate-x-1/2'
      }
    },
    collapsible: {
      offcanvas: {
        root: 'group/sidebar hidden',
        gap: 'data-[state=collapsed]:w-0'
      },
      icon: {
        root: 'group/sidebar hidden',
        gap: 'data-[state=collapsed]:w-(--sidebar-width-icon)',
        container: 'data-[state=collapsed]:w-(--sidebar-width-icon)',
        actions: 'group-data-[state=collapsed]/sidebar:hidden',
        body: 'group-data-[state=collapsed]/sidebar:overflow-hidden'
      },
      none: {
        root: 'h-full w-(--sidebar-width)'
      }
    },
    resizable: {
      true: {
        rail: 'cursor-col-resize touch-none'
      }
    },
    variant: {
      sidebar: {
        container: 'data-peek:bg-default data-peek:shadow-lg'
      },
      floating: {
        container: 'p-4 border-transparent data-peek:*:data-[slot=inner]:bg-default',
        inner: 'rounded-lg ring ring-default shadow-lg',
        rail: 'inset-y-4'
      },
      inset: {
        container: 'py-4 border-transparent data-peek:border-default data-peek:bg-default data-peek:shadow-lg',
        inner: 'divide-transparent',
        rail: 'inset-y-4'
      }
    }
  },
  compoundVariants: [{
    breakpoint: 'sm',
    collapsible: ['offcanvas', 'icon'],
    class: {
      root: 'sm:block'
    }
  }, {
    breakpoint: 'md',
    collapsible: ['offcanvas', 'icon'],
    class: {
      root: 'md:block'
    }
  }, {
    breakpoint: 'lg',
    collapsible: ['offcanvas', 'icon'],
    class: {
      root: 'lg:block'
    }
  }, {
    breakpoint: 'xl',
    collapsible: ['offcanvas', 'icon'],
    class: {
      root: 'xl:block'
    }
  }, {
    breakpoint: '2xl',
    collapsible: ['offcanvas', 'icon'],
    class: {
      root: '2xl:block'
    }
  }, {
    side: 'left',
    collapsible: ['offcanvas', 'icon'],
    resizable: false,
    class: {
      rail: 'cursor-w-resize rtl:cursor-e-resize data-[state=collapsed]:cursor-e-resize data-[state=collapsed]:rtl:cursor-w-resize'
    }
  }, {
    side: 'right',
    collapsible: ['offcanvas', 'icon'],
    resizable: false,
    class: {
      rail: 'cursor-e-resize rtl:cursor-w-resize data-[state=collapsed]:cursor-w-resize data-[state=collapsed]:rtl:cursor-e-resize'
    }
  }, {
    side: 'left',
    collapsible: 'none',
    class: {
      root: 'border-e border-default'
    }
  }, {
    side: 'right',
    collapsible: 'none',
    class: {
      root: 'border-s border-default'
    }
  }, {
    side: 'left',
    collapsible: 'offcanvas',
    class: {
      container: 'data-[state=collapsed]:-inset-s-(--sidebar-width)'
    }
  }, {
    side: 'right',
    collapsible: 'offcanvas',
    class: {
      container: 'data-[state=collapsed]:-inset-e-(--sidebar-width)'
    }
  }, {
    // Fades in place, only out of the way once it's gone
    collapsible: 'offcanvas',
    peek: true,
    transition: true,
    class: {
      container: 'data-[state=collapsed]:opacity-0 transition-[opacity,inset] duration-100 ease-[ease-out,step-start] data-[state=collapsed]:ease-[ease-out,step-end]'
    }
  }, {
    variant: 'floating',
    collapsible: 'icon',
    class: {
      gap: 'data-[state=collapsed]:w-[calc(var(--sidebar-width-icon)+(--spacing(8)))]',
      container: 'data-[state=collapsed]:w-[calc(var(--sidebar-width-icon)+(--spacing(8))+2px)]'
    }
  }, {
    variant: 'floating',
    collapsible: 'none',
    class: {
      root: 'p-4 border-0'
    }
  }, {
    variant: 'inset',
    collapsible: 'none',
    class: {
      root: 'py-4 border-0'
    }
  }, {
    variant: 'floating',
    side: 'left',
    class: {
      rail: 'inset-e-4'
    }
  }, {
    variant: 'floating',
    side: 'right',
    class: {
      rail: 'inset-s-[calc(--spacing(4)-1px)]'
    }
  }]
})
