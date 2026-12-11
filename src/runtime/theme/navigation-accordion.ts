import { colorVariant, highlightColorVariant } from './color'
import { defineTheme } from '../utils/theme'

// The look of a link and of a trigger that shows its label
const entry = 'group relative w-full flex items-center gap-(--ui-control-gap) font-medium text-(length:--ui-control-text-md)/(--ui-control-text-md--line-height) [--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] [--ui-control-gap:var(--ui-control-gap-md)] [--ui-control-icon-size:var(--ui-control-icon-size-md)] px-(--ui-control-px) py-(--ui-control-py) text-start before:absolute before:z-[-1] before:rounded-md before:inset-y-px before:inset-x-0 focus:outline-none focus-visible:outline-none focus-visible:before:outline-(length:--ui-focus-width) before:outline-accent-focus'

export default defineTheme({
  slots: {
    root: 'flex flex-col',
    accordion: 'isolate min-w-0',
    item: 'min-w-0',
    header: 'flex items-center min-w-0',
    trigger: `${entry} group-data-[collapsible=icon]/sidebar:px-(--ui-control-py)`,
    link: `${entry} group-data-[collapsible=icon]/sidebar:px-(--ui-control-py)`,
    linkIcon: 'shrink-0 size-(--ui-control-icon-size)',
    linkLeadingAvatar: 'shrink-0',
    linkLeadingChip: '',
    linkLabel: 'truncate group-data-[collapsible=icon]/sidebar:sr-only',
    linkLabelExternalIcon: 'inline-block size-3 align-top text-faint',
    linkTrailing: 'ms-auto inline-flex gap-1.5 items-center group-data-[collapsible=icon]/sidebar:hidden',
    linkTrailingBadge: 'shrink-0',
    linkTrailingIcon: 'size-(--ui-control-icon-size) shrink-0 group-data-open:rotate-180 transition-transform duration-200 ease-out motion-reduce:transition-none',
    // The height is measured by UI SDK while the panel opens or closes, and 'auto' once open
    panel: 'h-(--accordion-panel-height) overflow-y-clip transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none group-data-[collapsible=icon]/sidebar:hidden',
    // Under the center of the parent's icon, its padding plus half the icon
    childList: 'isolate ms-4.5 border-s border-default',
    childItem: 'ps-1.5 -ms-px',
    group: 'min-w-0',
    groupLabel: 'w-full flex items-center [--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:var(--ui-control-py-md)] px-(--ui-control-px) py-(--ui-control-py) font-semibold text-xs/4 text-strong group-data-[collapsible=icon]/sidebar:sr-only',
    groupList: 'min-w-0',
    separator: 'my-1.5 h-px bg-border'
  },
  variants: {
    color: colorVariant({ link: '', trigger: '' }),
    highlightColor: highlightColorVariant({ link: '', trigger: '' }),
    variant: {
      pill: '',
      link: ''
    },
    // A trigger beside the link of its item: only its chevron, hidden with the labels
    split: {
      true: {
        trigger: 'w-auto shrink-0 px-(--ui-control-py) group-data-[collapsible=icon]/sidebar:hidden'
      }
    },
    active: {
      true: '',
      false: {
        link: 'text-muted',
        trigger: 'text-muted',
        linkIcon: 'text-faint'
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
    level: {
      true: ''
    }
  },
  compoundVariants: [{
    highlight: true,
    level: true,
    class: {
      link: 'after:absolute after:-inset-s-1.5 after:inset-y-0.5 after:block after:w-px after:rounded-full after:transition-colors'
    }
  }, {
    highlight: true,
    level: true,
    active: true,
    class: {
      link: 'after:bg-(--ui-highlight)'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'pill',
    class: {
      link: 'hover:text-default hover:before:bg-tint transition-colors before:transition-colors',
      trigger: 'hover:text-default hover:before:bg-tint transition-colors before:transition-colors',
      linkIcon: 'group-hover:text-default transition-colors'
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
      link: 'hover:before:bg-tint before:transition-colors'
    }
  }, {
    disabled: false,
    active: false,
    variant: 'link',
    class: {
      link: 'hover:text-default transition-colors',
      trigger: 'hover:text-default transition-colors',
      linkIcon: 'group-hover:text-default transition-colors'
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
    variant: 'pill'
  }
})
