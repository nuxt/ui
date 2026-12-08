import { colorVariant, highlightColorVariant } from './color'
import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative flex gap-1.5 [&>div]:min-w-0',
    list: 'isolate min-w-0',
    label: 'w-full flex items-center [--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] px-(--ui-control-px) py-(--ui-control-py) gap-(--ui-control-gap) font-semibold text-xs/4 text-strong',
    item: 'min-w-0',
    link: 'group relative w-full flex items-center gap-(--ui-control-gap) font-medium text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) before:absolute before:z-[-1] before:rounded-md focus:outline-none focus-visible:outline-none focus-visible:before:outline-(length:--ui-focus-width) before:outline-accent-focus',
    linkLeadingIcon: 'shrink-0 size-(--ui-control-icon-size)',
    linkLeadingAvatar: 'shrink-0',
    linkLeadingChip: '',
    linkTrailing: 'group ms-auto inline-flex gap-1.5 items-center',
    linkTrailingBadge: 'shrink-0',
    linkTrailingIcon: 'size-(--ui-control-icon-size) transform shrink-0 group-data-[state=open]:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    linkLabel: 'truncate',
    linkLabelExternalIcon: 'inline-block size-3 align-top text-faint',
    childList: 'isolate',
    childLabel: 'text-xs text-strong',
    childItem: '',
    childLink: 'group relative size-full flex items-start text-start text-sm before:absolute before:z-[-1] before:rounded-md focus:outline-none focus-visible:outline-none focus-visible:before:outline-(length:--ui-focus-width) before:outline-accent-focus',
    childLinkWrapper: 'min-w-0',
    childLinkIcon: 'size-4 shrink-0',
    childLinkLabel: 'truncate',
    childLinkLabelExternalIcon: 'inline-block size-3 align-top text-faint',
    childLinkDescription: 'text-muted',
    separator: 'px-2 h-px bg-border',
    viewportWrapper: 'absolute top-full inset-s-0 flex w-full',
    viewport: 'relative overflow-hidden bg-overlay shadow-lg rounded-md ring ring-default h-(--reka-navigation-menu-viewport-height) w-full transition-[width,height,left,right] duration-200 ease-out motion-reduce:transition-none origin-[top_center] data-[state=open]:animate-[scale-in_100ms_var(--ease-out)] data-[state=closed]:animate-[scale-out_100ms_var(--ease-out)] z-1',
    content: '',
    indicator: 'absolute left-0 data-[state=visible]:animate-[fade-in_100ms_var(--ease-out)] data-[state=hidden]:animate-[fade-out_100ms_var(--ease-out)] data-[state=hidden]:opacity-0 bottom-0 z-2 w-(--reka-navigation-menu-indicator-size) translate-x-(--reka-navigation-menu-indicator-position) flex h-2.5 items-end justify-center overflow-hidden transition-[translate,width] duration-200 ease-out motion-reduce:transition-none',
    arrow: 'relative top-[50%] size-2.5 rotate-45 border border-default bg-overlay z-1 rounded-xs'
  },
  variants: {
    color: colorVariant({ link: '', childLink: '' }),
    highlightColor: highlightColorVariant({ link: '' }),
    variant: {
      pill: '',
      link: ''
    },
    orientation: {
      horizontal: {
        root: 'items-center justify-between',
        list: 'flex items-center',
        item: 'py-2',
        link: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] px-(--ui-control-px) py-(--ui-control-py) before:inset-x-px before:inset-y-0',
        childList: 'grid p-2',
        childLink: 'px-3 py-2 gap-2 before:inset-x-px before:inset-y-0',
        childLinkLabel: 'font-medium',
        content: 'absolute top-0 inset-s-0 w-full max-h-[70vh] overflow-y-auto'
      },
      vertical: {
        root: 'flex-col',
        link: 'flex-row [--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] px-(--ui-control-px) py-(--ui-control-py) before:inset-y-px before:inset-x-0',
        childLabel: 'px-1.5 py-0.5',
        childLink: 'p-1.5 gap-1.5 before:inset-y-px before:inset-x-0'
      }
    },
    // Equal padding, to keep a link in place while a sidebar collapses. After
    // `orientation`, which sets the horizontal padding
    square: {
      true: { link: 'px-(--ui-control-py)' }
    },
    contentOrientation: {
      horizontal: {
        viewportWrapper: 'justify-center',
        content: 'data-[motion=from-start]:animate-[enter-from-left_200ms_var(--ease-out)] data-[motion=from-end]:animate-[enter-from-right_200ms_var(--ease-out)] data-[motion=to-start]:animate-[exit-to-left_200ms_var(--ease-out)] data-[motion=to-end]:animate-[exit-to-right_200ms_var(--ease-out)]'
      },
      vertical: {
        viewport: 'sm:w-(--reka-navigation-menu-viewport-width) left-(--reka-navigation-menu-viewport-left) rtl:left-auto rtl:right-[calc(100%-var(--reka-navigation-menu-viewport-left)-var(--reka-navigation-menu-viewport-width))]'
      }
    },
    active: {
      true: {
        childLink: 'before:bg-soft text-strong',
        childLinkIcon: 'text-default'
      },
      false: {
        link: 'text-muted',
        linkLeadingIcon: 'text-faint',
        childLink: 'hover:before:bg-tint text-default hover:text-strong transition-colors before:transition-colors',
        childLinkIcon: 'text-faint group-hover:text-default transition-colors'
      }
    },
    disabled: {
      true: {
        link: 'cursor-not-allowed opacity-(--ui-disabled-opacity)'
      }
    },
    highlight: {
      true: ''
    },
    level: {
      true: ''
    },
    collapsed: {
      true: ''
    }
  },
  compoundVariants: [{
    orientation: 'horizontal',
    contentOrientation: 'horizontal',
    class: {
      childList: 'grid-cols-2 gap-2'
    }
  }, {
    orientation: 'horizontal',
    contentOrientation: 'vertical',
    class: {
      childList: 'gap-1',
      content: 'w-60'
    }
  }, {
    orientation: 'vertical',
    collapsed: false,
    class: {
      // Under the center of the parent's icon, its padding plus half the icon
      childList: 'ms-4.5 border-s border-default',
      childItem: 'ps-1.5 -ms-px',
      content: 'data-[state=open]:animate-[collapsible-down_200ms_var(--ease-out)] data-[state=closed]:animate-[collapsible-up_200ms_var(--ease-out)] data-[state=closed]:overflow-hidden'
    }
  }, {
    orientation: 'vertical',
    collapsed: true,
    class: {
      link: 'px-(--ui-control-py)',
      linkLabel: 'hidden',
      linkTrailing: 'hidden',
      content: 'shadow-sm rounded-sm min-h-6 p-1'
    }
  }, {
    orientation: 'horizontal',
    highlight: true,
    class: {
      link: 'after:absolute after:-bottom-2 after:inset-x-(--ui-control-px) after:block after:h-px after:rounded-full after:transition-colors'
    }
  }, {
    orientation: 'vertical',
    highlight: true,
    level: true,
    class: {
      link: 'after:absolute after:-inset-s-1.5 after:inset-y-0.5 after:block after:w-px after:rounded-full after:transition-colors'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'pill',
    class: {
      link: 'hover:text-default hover:before:bg-tint transition-colors before:transition-colors',
      linkLeadingIcon: 'group-hover:text-default transition-colors'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'pill',
    orientation: 'horizontal',
    class: {
      link: 'data-[state=open]:text-default',
      linkLeadingIcon: 'group-data-[state=open]:text-default'
    }
  }, {
    disabled: false,
    variant: 'pill',
    highlight: true,
    orientation: 'horizontal',
    class: {
      link: 'data-[state=open]:before:bg-tint'
    }
  }, {
    disabled: false,
    variant: 'pill',
    highlight: false,
    active: false,
    orientation: 'horizontal',
    class: {
      link: 'data-[state=open]:before:bg-tint'
    }
  }, {
    variant: 'pill',
    active: true,
    class: {
      link: 'text-accent',
      linkLeadingIcon: 'text-accent group-data-[state=open]:text-accent'
    }
  }, {
    variant: 'pill',
    active: true,
    highlight: false,
    class: {
      link: 'before:bg-soft'
    }
  }, {
    variant: 'pill',
    active: true,
    highlight: true,
    disabled: false,
    class: {
      link: 'hover:before:bg-tint before:transition-colors'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'link',
    class: {
      link: 'hover:text-default transition-colors',
      linkLeadingIcon: 'group-hover:text-default transition-colors'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'link',
    orientation: 'horizontal',
    class: {
      link: 'data-[state=open]:text-default',
      linkLeadingIcon: 'group-data-[state=open]:text-default'
    }
  }, {
    variant: 'link',
    active: true,
    class: {
      link: 'text-accent',
      linkLeadingIcon: 'text-accent group-data-[state=open]:text-accent'
    }
  }, {
    highlight: true,
    level: true,
    active: true,
    class: {
      link: 'after:bg-(--ui-highlight)'
    }
  }],
  defaultVariants: {
    color: 'primary',
    highlightColor: 'primary',
    variant: 'pill'
  }
})
