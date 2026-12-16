import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative group/blog-post flex flex-col rounded-lg overflow-hidden',
    header: 'relative overflow-hidden aspect-video w-full pointer-events-none',
    body: 'min-w-0 flex-1 flex flex-col',
    footer: '',
    image: 'object-cover object-top size-full',
    title: 'text-xl text-pretty font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold)) text-strong',
    description: 'mt-1 text-base text-pretty',
    authors: 'pt-4 mt-auto flex flex-wrap gap-x-3 gap-y-1.5',
    avatar: '',
    meta: 'flex items-center gap-2 mb-2',
    date: 'text-sm',
    badge: ''
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'lg:grid lg:grid-cols-2 lg:items-center gap-x-8',
        body: 'justify-center p-(--ui-gutter) lg:px-0'
      },
      vertical: {
        root: 'flex flex-col',
        body: 'p-(--ui-gutter)'
      }
    },
    variant: {
      outline: {
        root: 'bg-default ring ring-default',
        date: 'text-default',
        description: 'text-muted'
      },
      soft: {
        root: 'bg-tint',
        date: 'text-muted',
        description: 'text-default'
      },
      subtle: {
        root: 'bg-tint ring ring-default',
        date: 'text-muted',
        description: 'text-default'
      },
      ghost: {
        date: 'text-default',
        description: 'text-muted',
        header: 'shadow-lg rounded-lg'
      },
      naked: {
        root: 'p-0 sm:p-0',
        date: 'text-default',
        description: 'text-muted',
        header: 'shadow-lg rounded-lg'
      }
    },
    to: {
      true: {
        root: 'outline-focus has-[>:is(a,button):focus-visible]:outline-(length:--ui-focus-width) transition',
        image: 'transform transition-transform ease-out motion-reduce:transition-none group-hover/blog-post:scale-110',
        avatar: 'inline-flex transform transition-transform ease-out motion-reduce:transition-none hover:scale-115 rounded-full outline-focus focus-visible:outline-(length:--ui-focus-width)'
      }
    },
    image: {
      true: ''
    }
  },
  compoundVariants: [{
    variant: 'outline',
    to: true,
    class: {
      root: 'hover:bg-tint'
    }
  }, {
    variant: 'soft',
    to: true,
    class: {
      root: 'hover:bg-soft'
    }
  }, {
    variant: 'subtle',
    to: true,
    class: {
      root: 'hover:bg-soft hover:ring-strong'
    }
  }, {
    variant: ['outline', 'subtle'],
    to: true,
    class: {
      root: 'has-[>:is(a,button):focus-visible]:ring-primary'
    }
  }, {
    variant: 'ghost',
    to: true,
    class: {
      root: 'hover:bg-tint',
      header: 'group-hover/blog-post:shadow-none transition-[box-shadow,border-radius] ease-out'
    }
  }, {
    variant: 'ghost',
    to: true,
    orientation: 'vertical',
    class: {
      header: 'group-hover/blog-post:rounded-b-none'
    }
  }, {
    variant: 'ghost',
    to: true,
    orientation: 'horizontal',
    class: {
      header: 'group-hover/blog-post:rounded-e-none'
    }
  }, {
    orientation: 'vertical',
    image: false,
    variant: 'naked',
    class: {
      body: 'p-0 sm:p-0'
    }
  }],
  defaultVariants: {
    variant: 'outline'
  }
})
