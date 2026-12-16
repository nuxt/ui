import type { Context, Node } from './ast'
import { attributeValue, expressionOf, walk, walkElements } from './ast'

/**
 * A piece of a file where classes or CSS variables can be written, with its offset in the file.
 *
 * - `class`: a static `class` or `*-class` attribute.
 * - `string`: a string in a template expression or a script, like `:ui` objects, `:class` and `app.config.ts`.
 * - `attribute`: another static attribute, like `style`. Only its variables are read.
 * - `css`: a stylesheet or a `<style>` block.
 */
export interface Text {
  kind: 'class' | 'string' | 'attribute' | 'css'
  value: string
  start: number
  /** A string that names the property it sets: an object key like `{ '--ui-bg': 'white' }` or `setProperty('--ui-bg', …)`. */
  sets?: boolean
}

const CLASS_ATTRIBUTE = /^(?:class|[\w-]+-class|\w+Class)$/

/** Every text of a file where a class or a CSS variable can be written. */
export function texts(ctx: Context): Text[] {
  const out: Text[] = []
  const strings = (node: Node) => {
    walk(node, (child, parent) => {
      // `import x from '...'` and `import('...')` name modules
      if (parent?.source === child || (parent?.type === 'CallExpression' && (parent.callee.type === 'Import' || parent.callee.name === 'require'))) return
      if (child.type === 'StringLiteral') {
        const sets = (parent?.type === 'ObjectProperty' && parent.key === child)
          || (parent?.type === 'CallExpression' && parent.arguments[0] === child && parent.callee.property?.name === 'setProperty')
        out.push({ kind: 'string', value: ctx.code.slice(child.start + 1, child.end - 1), start: child.start + 1, ...(sets && { sets }) })
      } else if (child.type === 'TemplateElement' && ctx.code.slice(child.start, child.end) === child.value.raw) {
        out.push({ kind: 'string', value: child.value.raw, start: child.start })
      }
    })
  }

  if (ctx.template) {
    walkElements(ctx.template, (element) => {
      for (const prop of element.props) {
        if (prop.type === 6) {
          const value = attributeValue(prop)
          if (value) out.push({ kind: CLASS_ATTRIBUTE.test(prop.name) ? 'class' : 'attribute', value: ctx.code.slice(value.start, value.end), start: value.start })
        } else {
          const expression = expressionOf(prop)
          if (expression) strings(expression)
        }
      }
    })
  }
  for (const script of ctx.scripts) strings(script)
  for (const { content, offset } of ctx.styles) out.push({ kind: 'css', value: content, start: offset })

  return out
}

/** The class tokens of a text: every word of a class or a string, the `@apply` lists of a stylesheet. */
export function classTokens(text: Text): { token: string, start: number }[] {
  const out: { token: string, start: number }[] = []
  const words = (value: string, offset: number) => {
    for (const match of value.matchAll(/\S+/g)) out.push({ token: match[0], start: offset + match.index })
  }
  if (text.kind === 'class' || text.kind === 'string') {
    words(text.value, text.start)
  } else if (text.kind === 'css') {
    for (const match of text.value.matchAll(/@apply\s+([^;}]+)/g)) {
      words(match[1]!, text.start + match.index + match[0].indexOf(match[1]!))
    }
  }
  return out
}

/**
 * Splits a class into its variants and its utility, at the last `:` outside brackets:
 * `hover:data-[state=open]:!bg-elevated/50` gives the utility `bg-elevated/50` at its offset,
 * without the `!` and `-` around it.
 */
export function utilityOf(token: string): { utility: string, start: number } {
  let depth = 0
  let start = 0
  for (let i = 0; i < token.length; i++) {
    const char = token[i]
    if (char === '[' || char === '(') depth++
    else if (char === ']' || char === ')') depth--
    else if (char === ':' && depth === 0) start = i + 1
  }
  while (token[start] === '!' || token[start] === '-') start++
  const utility = token.slice(start).replace(/!$/, '')
  return { utility, start }
}

/** The CSS variables a text names, `--ui-bg-elevated` in `var(--ui-bg-elevated)` and in `bg-(--ui-bg-elevated)`. */
export function variables(text: Text, pattern: RegExp): { name: string, start: number }[] {
  return [...text.value.matchAll(pattern)].map(match => ({ name: match[0], start: text.start + match.index }))
}
