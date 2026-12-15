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
    // Attributes one by one, so a quoted value is never read as one
    for (const attribute of match[2]!.matchAll(/(\s*)([^\s=]+)(?:=(?:"[^"]*"|'[^']*'|\S+))?/g)) {
      const name = attribute[2]!
      if (match[1] === 'code-tree') {
        if (name === 'items' || name === ':items') report(ctx, SECTION, start + attribute.index + attribute[1]!.length, '`items` on `code-tree` is removed: pass the code blocks in the default slot')
      } else if (name === 'as') {
        ctx.s.remove(start + attribute.index, start + attribute.index + attribute[0].length)
        record(ctx, SECTION)
      }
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
  return maskInline(lines.join('\n'))
}

/** Blanks inline code spans: a run of backticks up to the next run of the same length. */
function maskInline(code: string) {
  let out = ''
  let index = 0
  while (index < code.length) {
    const open = code.indexOf('`', index)
    if (open < 0) break
    let length = 1
    while (code[open + length] === '`') length++
    let close = -1
    for (let at = code.indexOf('`', open + length); at >= 0; at = code.indexOf('`', at)) {
      let run = 1
      while (code[at + run] === '`') run++
      if (run === length) {
        close = at
        break
      }
      at += run
    }
    // An unclosed run, or a span across a paragraph, is text
    const span = close < 0 ? '' : code.slice(open, close + length)
    if (!span || span.includes('\n\n')) {
      out += code.slice(index, open + length)
      index = open + length
      continue
    }
    out += code.slice(index, open) + span.replace(/[^\n]/g, ' ')
    index = close + length
  }
  return out + code.slice(index)
}

export default {
  section: SECTION,
  run
} satisfies Migration
