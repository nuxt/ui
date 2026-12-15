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
  for (const { component, attributes } of mdcComponents(ctx.code, /field(?:-group)?|code-tree/)) {
    for (const attribute of attributes) {
      if (component === 'code-tree') {
        if (attribute.name === 'items' || attribute.name === ':items') report(ctx, SECTION, attribute.start, '`items` on `code-tree` is removed: pass the code blocks in the default slot')
      } else if (attribute.name === 'as' || attribute.name === ':as') {
        ctx.s.remove(attribute.from, attribute.end)
        record(ctx, SECTION)
      }
    }
  }
}

interface MdcAttribute {
  /** The name as written, `:` included on a bound one. */
  name: string
  /** The value as written, quotes included. */
  value: string
  /** Where the attribute starts, after its leading spaces. */
  start: number
  /** Where its leading spaces start. */
  from: number
  end: number
}

/**
 * The MDC components of a Markdown file whose name matches, with their attributes:
 * `::field{name="id" as="li"}`, `:field-group{as="ul"}`. Code fences, inline code
 * and escaped directives (`\:field{}`) are left out.
 */
export function* mdcComponents(source: string, names: RegExp): Generator<{ component: string, attributes: MdcAttribute[] }> {
  const code = maskCode(source)
  let after = 0
  const wanted = new RegExp(`^(?:${names.source})$`)
  // Every directive, so the attributes of any of them are skipped as text
  for (const match of code.matchAll(/(?<![\w:\\]):+([a-z][\w-]*)\{/gi)) {
    const start = match.index + match[0].length
    // A directive written inside the attributes of another one is text: `title=":field{as='li'}"`
    if (match.index < after) continue
    const end = closingBrace(code, start)
    if (end < 0) continue
    // Attributes one by one, so a quoted value is never read as one
    // A bound value (`:title="a\\"b"`) takes escapes, a static one keeps its backslashes
    const attributes = [...code.slice(start, end).matchAll(/(\s*)(?:(:[^\s=]+)(?:=("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\S+))?|([^\s=]+)(?:=("[^"]*"|'[^']*'|\S+))?)/g)].map(attribute => ({
      name: attribute[2] ?? attribute[4]!,
      value: attribute[3] ?? attribute[5] ?? '',
      from: start + attribute.index,
      start: start + attribute.index + attribute[1]!.length,
      end: start + attribute.index + attribute[0].length
    }))
    // A `{` in a name means the list never closed: `:card{ :field{as="li"}` holds a live field.
    // One in a value is fine: `name=a{b`. Text the attributes don't cover (`as=` with no value) makes the list text
    const covered = attributes.every((attribute, index) => attribute.from === (attributes[index - 1]?.end ?? start))
    if (!covered || (attributes.at(-1)?.end ?? start) < start + code.slice(start, end).trimEnd().length || attributes.some(attribute => attribute.name.includes('{'))) continue
    after = end
    if (!wanted.test(match[1]!)) continue
    yield { component: match[1]!, attributes }
  }
}

/** The `}` that closes an MDC attribute list on its line, outside quoted values, or -1. */
function closingBrace(code: string, from: number) {
  for (let index = from; index < code.length; index++) {
    const char = code[index]
    if (char === '}') return index
    if (char === '\n') return -1
    if (char === '"' || char === '\'') {
      // To the closing quote, past escaped ones in a bound value like `:title="a\"b"`
      const bound = /(?:^|[\s{]):[^\s=]+=$/.test(code.slice(Math.max(from - 1, 0), index))
      let close = index + 1
      while (close < code.length && code[close] !== char && code[close] !== '\n') close += bound && code[close] === '\\' ? 2 : 1
      if (code[close] !== char) return -1
      index = close
    }
  }
  return -1
}

/** Blanks the front matter, fenced code blocks and inline code spans, keeping offsets. */
function maskCode(code: string) {
  const blank = (text: string) => text.replace(/[^\n]/g, ' ')
  const front = /^---[ \t]*\r?\n(?:[^\n]*\n)*?---[ \t]*(?:\r?\n|$)/.exec(code)?.[0] ?? ''
  code = blank(front) + code.slice(front.length)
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
    // `\`` is a backtick, not an opener: the run starts after it
    let slashes = 0
    while (code[open - 1 - slashes] === '\\') slashes++
    if (slashes % 2) {
      out += code.slice(index, open + 1)
      index = open + 1
      continue
    }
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
    if (!span || /\n[ \t\r]*\n/.test(span)) {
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
