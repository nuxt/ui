import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    content: 'relative size-full flex-1',
    base: [
      // The editor has no `color`, so selections use `primary`
      'w-full outline-none *:my-(--ui-prose-flow) *:first:mt-0 *:last:mb-0 sm:px-8 [--ui-accent:var(--ui-primary)] selection:bg-accent-strong',
      // Paragraph
      '[&_p]:leading-(--ui-prose-leading)',
      // Links
      '[&_a]:text-primary [&_a]:border-b [&_a]:border-transparent [&_a]:hover:border-current [&_a]:focus-visible:border-transparent [&_a]:font-medium [&_a]:focus-visible:rounded-xs [&_a]:outline-focus [&_a]:focus-visible:outline-(length:--ui-focus-width) [&_a:has(>code)]:focus-visible:outline-0',
      '[&_a]:transition-colors',
      // Code inside links
      '[&_a:has(>code)]:border-b-0 [&_a>code]:border-dashed [&_a>code]:border-default [&_a>code]:outline-focus [&_a:focus-visible>code]:outline-(length:--ui-focus-width) [&_a:hover>code]:border-current [&_a:hover>code]:text-primary [&_a:focus-visible>code]:border-current [&_a:focus-visible>code]:text-primary',
      '[&_a>code]:transition-colors',
      // Mentions
      '[&_.mention]:text-primary [&_.mention]:font-medium',
      // Headings - shared styles
      '[&_:is(h1,h2,h3,h4,h5,h6)]:text-strong [&_:is(h1,h2,h3,h4,h5,h6)]:font-(--ui-font-weight-heading,--theme(--font-weight-bold))',
      // Headings - unique styles
      '[&_h1]:text-3xl',
      '[&_h2]:text-2xl',
      '[&_h3]:text-xl',
      '[&_h4]:text-lg',
      '[&_h5]:text-base',
      '[&_h6]:text-base',
      // Code inside headings
      '[&_:is(h1,h2,h3,h4,h5,h6)>code]:border-dashed [&_:is(h1,h2,h3,h4,h5,h6)>code]:border-default [&_:is(h1,h2,h3,h4,h5,h6)>code]:font-(--ui-font-weight-heading,--theme(--font-weight-bold))',
      '[&_h2>code]:text-xl/6',
      '[&_h3>code]:text-lg/5',
      // Blockquote & HR
      '[&_blockquote]:border-s-4 [&_blockquote]:border-strong [&_blockquote]:ps-4 [&_blockquote]:italic',
      '**:data-[type=horizontalRule]:my-8 **:data-[type=horizontalRule]:py-2',
      '[&_hr]:border-t [&_hr]:border-default',
      // Code blocks
      '[&_pre]:text-sm/6 [&_pre]:border [&_pre]:border-default [&_pre]:bg-tint [&_pre]:rounded-md [&_pre]:px-4 [&_pre]:py-3 [&_pre]:whitespace-pre-wrap [&_pre]:wrap-break-word [&_pre]:overflow-x-auto',
      '[&_pre_code]:p-0 [&_pre_code]:text-inherit [&_pre_code]:rounded-none [&_pre_code]:inline [&_pre_code]:border-0 [&_pre_code]:bg-transparent',
      // Inline code
      '[&_code]:px-1 [&_code]:py-px [&_code]:text-sm [&_code]:font-mono [&_code]:font-medium [&_code]:rounded-sm [&_code]:inline-block [&_code]:border [&_code]:border-transparent [&_code]:text-strong [&_code]:bg-soft',
      // Lists
      '[&_:is(ul,ol)]:ps-6',
      '[&_ul]:list-disc [&_ul]:marker:text-(--ui-border-strong)',
      '[&_ol]:list-decimal [&_ol]:marker:text-muted',
      '[&_li]:my-[calc(var(--ui-prose-flow)/4)] [&_li]:ps-1.5',
      // Images
      '[&_img]:rounded-md [&_img]:block [&_img]:max-w-full [&_img.ProseMirror-selectednode]:outline-2 [&_img.ProseMirror-selectednode]:outline-primary',
      // Selected nodes
      '[&_.ProseMirror-selectednode:not(img):not(pre):not([data-node-view-wrapper])]:bg-accent-strong'
    ]
  },
  variants: {
    placeholderMode: {
      firstLine: {
        base: '[&_:is(p,h1,h2,h3,h4,h5,h6).is-editor-empty:first-child]:before:content-[attr(data-placeholder)] [&_:is(p,h1,h2,h3,h4,h5,h6).is-editor-empty:first-child]:before:text-faint [&_:is(p,h1,h2,h3,h4,h5,h6).is-editor-empty:first-child]:before:float-start [&_:is(p,h1,h2,h3,h4,h5,h6).is-editor-empty:first-child]:before:h-0 [&_:is(p,h1,h2,h3,h4,h5,h6).is-editor-empty:first-child]:before:pointer-events-none'
      },
      everyLine: {
        base: '[&_:is(p,h1,h2,h3,h4,h5,h6).is-empty]:before:content-[attr(data-placeholder)] [&_:is(p,h1,h2,h3,h4,h5,h6).is-empty]:before:text-faint [&_:is(p,h1,h2,h3,h4,h5,h6).is-empty]:before:float-start [&_:is(p,h1,h2,h3,h4,h5,h6).is-empty]:before:h-0 [&_:is(p,h1,h2,h3,h4,h5,h6).is-empty]:before:pointer-events-none'
      }
    }
  },
  defaultVariants: {
    placeholderMode: 'everyLine'
  }
})
