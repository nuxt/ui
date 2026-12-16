import { colorVariant, highlightColorVariant } from './color'
import { defineTheme } from '../utils/theme'

// The look of a top-level entry, shared by the links and the triggers
const entry = 'group relative w-full flex items-center gap-(--ui-control-gap) font-medium text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) [--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] px-(--ui-control-px) py-(--ui-control-py) before:absolute before:z-[-1] before:rounded-md focus:outline-none focus-visible:outline-none focus-visible:before:outline-(length:--ui-focus-width) before:outline-accent-focus'

export default defineTheme({
  slots: {
    root: 'relative flex gap-1.5',
    list: 'isolate min-w-0',
    item: 'min-w-0',
    group: 'min-w-0',
    groupLabel: 'w-full flex items-center [--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] px-(--ui-control-px) py-(--ui-control-py) font-semibold text-xs/4 text-strong',
    groupList: 'min-w-0',
    separator: 'my-1.5 h-px bg-border',
    link: entry,
    trigger: entry,
    linkIcon: 'shrink-0 size-(--ui-control-icon-size)',
    linkLeadingAvatar: 'shrink-0',
    linkLeadingChip: '',
    linkLabel: 'truncate',
    linkLabelExternalIcon: 'inline-block size-3 align-top text-faint',
    linkTrailing: 'ms-auto inline-flex gap-1.5 items-center',
    linkTrailingBadge: 'shrink-0',
    linkTrailingIcon: 'size-(--ui-control-icon-size) shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none',
    content: '',
    childList: 'isolate grid p-2',
    childLabel: 'px-1.5 py-1 text-xs font-semibold text-strong',
    childItem: '',
    childLink: 'group relative size-full flex items-start text-start text-sm before:absolute before:z-[-1] before:rounded-md before:inset-x-px before:inset-y-0 focus:outline-none focus-visible:outline-none focus-visible:before:outline-(length:--ui-focus-width) before:outline-accent-focus',
    childLinkWrapper: 'min-w-0',
    childLinkIcon: 'size-4 shrink-0',
    childLinkLabel: 'truncate',
    childLinkLabelExternalIcon: 'inline-block size-3 align-top text-faint',
    childLinkDescription: 'text-muted',
    childContent: 'min-w-48 max-h-(--available-height) overflow-y-auto bg-overlay shadow-lg rounded-md ring ring-default transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none origin-(--transform-origin) data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95',
    childTrailingIcon: 'size-4 shrink-0 ms-auto self-center rtl:-scale-x-100',
    viewport: 'relative overflow-hidden bg-overlay shadow-lg rounded-md ring ring-default w-(--viewport-width) h-(--viewport-height) [--panel-height:var(--available-height)] [--content-width:var(--anchor-width)] transition-[width,height,left,top,opacity,scale] duration-200 ease-out motion-reduce:transition-none origin-(--transform-origin) data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95',
    indicator: 'absolute z-2 flex h-2.5 items-end justify-center overflow-hidden pointer-events-none transition-[left,top,width,height,opacity] duration-200 ease-out motion-reduce:transition-none not-data-open:opacity-0',
    arrow: 'relative top-[50%] size-2.5 rotate-45 border border-default bg-overlay z-1 rounded-xs'
  },
  variants: {
    color: colorVariant({ link: '', trigger: '', childLink: '' }),
    highlightColor: highlightColorVariant({ link: '', trigger: '' }),
    variant: {
      pill: '',
      link: ''
    },
    orientation: {
      horizontal: {
        root: 'items-center justify-between',
        list: 'flex items-center',
        group: 'flex items-center',
        groupList: 'flex items-center',
        groupLabel: 'hidden',
        separator: 'my-0 mx-1.5 w-px h-5',
        item: 'py-2 flex items-center',
        link: 'before:inset-x-px before:inset-y-0',
        trigger: 'before:inset-x-px before:inset-y-0',
        linkTrailingIcon: 'group-data-open:rotate-180',
        // In a panel where other links have an icon, a link without one starts where their text does
        childLink: 'px-3 py-2 gap-2 in-[[data-slot=navigation-menu-content][data-has-icons]]:not-data-has-icon:ps-9',
        childLinkLabel: 'font-medium',
        indicator: 'left-(--active-item-left) w-(--active-item-width) bottom-0'
      },
      vertical: {
        root: 'flex-col',
        item: 'flex items-center',
        link: 'before:inset-y-px before:inset-x-0 group-data-[collapsible=icon]/sidebar:px-(--ui-control-py)',
        trigger: 'before:inset-y-px before:inset-x-0 group-data-[collapsible=icon]/sidebar:px-(--ui-control-py)',
        linkLabel: 'group-data-[collapsible=icon]/sidebar:sr-only',
        linkTrailing: 'group-data-[collapsible=icon]/sidebar:hidden',
        linkTrailingIcon: '-rotate-90 rtl:rotate-90',
        groupLabel: 'group-data-[collapsible=icon]/sidebar:sr-only',
        // The label of an item heads its panel while the labels are hidden
        childLabel: 'hidden group-data-[collapsible=icon]/sidebar:block',
        childLink: 'p-1.5 gap-1.5 in-[[data-slot=navigation-menu-content][data-has-icons]]:not-data-has-icon:ps-7',
        childList: 'p-1 gap-0.5 min-w-48',
        indicator: 'hidden'
      }
    },
    // A trigger beside the link of its item: only its chevron
    split: {
      true: {
        trigger: 'w-auto shrink-0 px-(--ui-control-py)',
        link: ''
      }
    },
    // Equal padding, to keep a link in place while a sidebar collapses
    square: {
      true: { link: 'px-(--ui-control-py)', trigger: 'px-(--ui-control-py)' }
    },
    contentOrientation: {
      horizontal: {
        content: 'absolute top-0 inset-s-0 w-(--content-width) max-h-(--panel-height) overflow-y-auto transition-[translate,opacity] duration-200 ease-out motion-reduce:transition-none data-[motion=from-end]:data-starting-style:translate-x-12 data-[motion=to-end]:data-ending-style:translate-x-12 data-[motion=from-start]:data-starting-style:-translate-x-12 data-[motion=to-start]:data-ending-style:-translate-x-12 rtl:data-[motion=from-end]:data-starting-style:-translate-x-12 rtl:data-[motion=to-end]:data-ending-style:-translate-x-12 rtl:data-[motion=from-start]:data-starting-style:translate-x-12 rtl:data-[motion=to-start]:data-ending-style:translate-x-12 data-ending-style:opacity-0 data-starting-style:opacity-0',
        childList: 'grid-cols-2 gap-2'
      },
      vertical: {
        content: 'absolute top-0 inset-s-0 w-60 max-h-(--panel-height) overflow-y-auto',
        childList: 'gap-1'
      }
    },
    // Without a viewport, each panel is its own popup
    viewport: {
      true: '',
      false: {
        content: 'static bg-overlay shadow-lg rounded-md ring ring-default max-h-(--available-height) origin-(--transform-origin) transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95 data-starting-style:translate-x-0 data-ending-style:translate-x-0'
      }
    },
    active: {
      true: {
        childLink: 'before:bg-soft text-strong',
        childLinkIcon: 'text-default'
      },
      false: {
        link: 'text-muted',
        trigger: 'text-muted',
        linkIcon: 'text-faint',
        childLink: 'hover:before:bg-tint text-default hover:text-strong transition-colors before:transition-colors',
        childLinkIcon: 'text-faint group-hover:text-default transition-colors'
      }
    },
    disabled: {
      true: {
        link: 'cursor-not-allowed opacity-(--ui-disabled-opacity)',
        trigger: 'cursor-not-allowed opacity-(--ui-disabled-opacity)'
      }
    },
    highlight: {
      true: ''
    },
    collapsed: {
      true: {
        link: 'px-(--ui-control-py)',
        trigger: 'px-(--ui-control-py)',
        linkLabel: 'sr-only',
        linkTrailing: 'hidden',
        groupLabel: 'sr-only',
        childLabel: 'block'
      }
    }
  },
  compoundVariants: [{
    // In a collapsed sidebar, a link keeps its icon and its chevron hides
    orientation: 'vertical',
    split: true,
    class: {
      trigger: 'group-data-[collapsible=icon]/sidebar:hidden'
    }
  }, {
    viewport: false,
    contentOrientation: 'horizontal',
    class: {
      content: 'w-(--anchor-width)'
    }
  }, {
    orientation: 'horizontal',
    highlight: true,
    class: {
      link: 'after:absolute after:-bottom-2 after:inset-x-(--ui-control-px) after:block after:h-px after:rounded-full after:transition-colors',
      trigger: 'after:absolute after:-bottom-2 after:inset-x-(--ui-control-px) after:block after:h-px after:rounded-full after:transition-colors'
    }
  }, {
    orientation: 'vertical',
    highlight: true,
    class: {
      link: 'after:absolute after:-inset-s-1.5 after:inset-y-0.5 after:block after:w-px after:rounded-full after:transition-colors',
      trigger: 'after:absolute after:-inset-s-1.5 after:inset-y-0.5 after:block after:w-px after:rounded-full after:transition-colors'
    }
  }, {
    highlight: true,
    active: true,
    class: {
      link: 'after:bg-(--ui-highlight)',
      trigger: 'after:bg-(--ui-highlight)'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'pill',
    class: {
      link: 'hover:text-default hover:before:bg-tint transition-colors before:transition-colors',
      trigger: 'hover:text-default hover:before:bg-tint transition-colors before:transition-colors data-open:text-default data-open:before:bg-tint',
      linkIcon: 'group-hover:text-default group-data-open:text-default transition-colors'
    }
  }, {
    variant: 'pill',
    active: true,
    class: {
      link: 'text-accent',
      trigger: 'text-accent',
      linkIcon: 'text-accent'
    }
  }, {
    variant: 'pill',
    active: true,
    highlight: false,
    class: {
      link: 'before:bg-soft',
      trigger: 'before:bg-soft'
    }
  }, {
    variant: 'pill',
    active: true,
    highlight: true,
    disabled: false,
    class: {
      link: 'hover:before:bg-tint before:transition-colors',
      trigger: 'hover:before:bg-tint before:transition-colors'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'link',
    class: {
      link: 'hover:text-default transition-colors',
      trigger: 'hover:text-default transition-colors data-open:text-default',
      linkIcon: 'group-hover:text-default group-data-open:text-default transition-colors'
    }
  }, {
    variant: 'link',
    active: true,
    class: {
      link: 'text-accent',
      trigger: 'text-accent',
      linkIcon: 'text-accent'
    }
  }],
  defaultVariants: {
    color: 'primary',
    highlightColor: 'primary',
    variant: 'pill',
    orientation: 'horizontal',
    contentOrientation: 'horizontal',
    viewport: true
  }
})
