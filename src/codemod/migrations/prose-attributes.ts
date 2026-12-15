import type { Context } from '../ast'
import { record, report, walkElements } from '../ast'
import type { Migration } from '..'
import { attributesOf, removeAttribute } from '../components'

const SECTION = 'prose-attributes'

const FIELDS = /^(?:Lazy)?Prose(?:Field|FieldGroup)$|^(?:lazy-)?prose-field(?:-group)?$/
const CODE_TREE = /^(?:Lazy)?ProseCodeTree$|^(?:lazy-)?prose-code-tree$/

/** `ProseField` and `ProseFieldGroup` lose `as`, in templates and in Markdown. `ProseCodeTree` loses `items`. */
function run(ctx: Context) {
  if (ctx.template) {
    walkElements(ctx.template, (element) => {
      if (FIELDS.test(element.tag)) {
        for (const attribute of attributesOf(element)) {
          if (attribute.name !== 'as') continue
          removeAttribute(ctx, attribute)
          record(ctx, SECTION)
        }
      } else if (CODE_TREE.test(element.tag)) {
        const items = attributesOf(element).find(attribute => attribute.name === 'items')
        if (items) report(ctx, SECTION, items.prop.loc.start.offset, '`items` on ProseCodeTree is removed: pass the code blocks in the default slot')
      }
    })
  }

  if (!/\.md$/.test(ctx.filename)) return
  // MDC: `::field{name="id" as="li"}`, `:field-group{as="ul"}`, outside code fences and inline code
  for (const match of maskCode(ctx.code).matchAll(/(?<![\w:]):+(field(?:-group)?|code-tree)\{([^}\n]*)\}/g)) {
    const start = match.index + match[0].indexOf('{') + 1
    if (match[1] === 'code-tree') {
      if (/(?:^|\s):?items=/.test(match[2]!)) report(ctx, SECTION, start, '`items` on `code-tree` is removed: pass the code blocks in the default slot')
      continue
    }
    for (const as of match[2]!.matchAll(/(^|\s+)as=(?:"[^"]*"|'[^']*'|[^\s}]+)/g)) {
      ctx.s.remove(start + as.index, start + as.index + as[0].length)
      record(ctx, SECTION)
    }
  }
}

/** Blanks fenced code blocks and inline code spans, keeping offsets. */
function maskCode(code: string) {
  const blank = (text: string) => text.replace(/[^\n]/g, ' ')
  let fence: string | undefined
  const lines = code.split('\n').map((line) => {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1]
    if (fence) {
      if (marker && marker[0] === fence[0] && marker.length >= fence.length && !line.trim().slice(marker.length).trim()) fence = undefined
      return blank(line)
    }
    if (marker) {
      fence = marker
      return blank(line)
    }
    return line
  })
  return lines.join('\n').replace(/(`+)[^`\n][^`]*\1/g, match => match.includes('\n\n') ? match : blank(match))
}

export default {
  section: SECTION,
  run
} satisfies Migration
