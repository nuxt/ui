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
  // Every directive, so the attributes of any of them are skipped as text. Like remark-mdc, one
  // starts a line or follows a space, `[`, `*`, `_` or `(`: `\:field{}` and `x=":field{}"` are text
  for (const match of code.matchAll(/(?<![^ \t\r\n[*_(]):+([a-z][\w-]*)\{/gi)) {
    const start = match.index + match[0].length
    // A directive written inside the attributes of another one is text: `title=":field{as='li'}"`
    if (match.index < after) continue
    const list = attributeList(code, start)
    if (!list) continue
    const { end, attributes } = list
    after = end
    if (!wanted.test(match[1]!)) continue
    yield { component: match[1]!, attributes }
  }
}

/**
 * Reads an MDC attribute list from just after its `{` the way remark-mdc does, on one line.
 * Returns undefined when remark-mdc would keep the list as text: `:card{ :field{as="li"}`,
 * `name="id"as="li"`, `as=`. A bound value (`:title="a\\"b"`) takes escapes, a static one keeps
 * its backslashes.
 */
function attributeList(code: string, from: number): { end: number, attributes: MdcAttribute[] } | undefined {
  const attributes: MdcAttribute[] = []
  const space = (index: number) => code[index] === ' ' || code[index] === '\t'
  let index = from
  while (true) {
    const before = index
    while (space(index)) index++
    const char = code[index]
    if (char === '}') return { end: index, attributes }
    if (char === undefined || char === '\n' || char === '\r') return
    const start = index
    if (char === '#' || char === '.') {
      // `#id` and `.class` shortcuts
      index++
      if (!/[^ \t\r\n"'#.<=>`}]/.test(code[index] ?? '')) return
      while (/[^ \t\r\n"'.<=>`}]/.test(code[index] ?? '')) index++
      if (/["'<=>`]/.test(code[index] ?? '')) return
      attributes.push({ name: code.slice(start, index), value: '', from: before, start, end: index })
      continue
    }
    if (!/[:_a-z]/i.test(char)) return
    const bound = char === ':'
    index++
    while (bound ? /[-a-z0-9]/i.test(code[index] ?? '') : /[-.:\w]/.test(code[index] ?? '')) index++
    const name = code.slice(start, index)
    let end = index
    while (space(index)) index++
    if (code[index] !== '=') {
      // A bound attribute needs a value, a static one is a boolean
      if (bound) return
      attributes.push({ name, value: '', from: before, start, end })
      index = end
      continue
    }
    index++
    while (space(index)) index++
    const quote = code[index]
    const valueStart = index
    if (quote === '"' || quote === '\'') {
      index++
      while (code[index] !== quote) {
        if (code[index] === undefined || code[index] === '\n' || code[index] === '\r') return
        index += bound && code[index] === '\\' ? (code.startsWith('\r\n', index + 1) ? 3 : 2) : 1
      }
      index++
      // Something must separate it from what follows
      if (!space(index) && code[index] !== '}') return
    } else {
      if (!/[^ \t\r\n<=>`}]/.test(quote ?? '')) return
      while (/[^ \t\r\n"'<=>`}]/.test(code[index] ?? '')) index++
      if (/["'<=>`]/.test(code[index] ?? '')) return
    }
    end = index
    attributes.push({ name, value: code.slice(valueStart, end), from: before, start, end })
  }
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
