import { babelParse, MagicString, parse as parseSFC } from 'vue/compiler-sfc'
import type { SFCTemplateBlock } from 'vue/compiler-sfc'
import { camelCase, kebabCase, pascalCase } from 'scule'
import type { Carry } from './config'

// `vue/compiler-sfc` doesn't re-export the template AST types, they're read off the block
export type RootNode = NonNullable<SFCTemplateBlock['ast']>
export type TemplateChildNode = RootNode['children'][number]
export type ElementNode = Extract<TemplateChildNode, { type: 1 }>
export type AttributeNode = Extract<ElementNode['props'][number], { type: 6 }>
export type DirectiveNode = Extract<ElementNode['props'][number], { type: 7 }>

/**
 * Babel nodes, from scripts and from template expressions alike. Template
 * expressions are parsed on their own and shifted to their offset in the
 * file, so every `start` and `end` is a position in the file.
 */
export type Node = any

export type ValueMap = Record<string, string>

export interface Report {
  /** The heading anchor of the section in the migration guide. */
  section: string
  message: string
  line: number
  column: number
  /** The line the report points at. */
  snippet: string
}

/** One file being migrated: its parsed parts, the edits and the reports. */
export interface Context {
  filename: string
  code: string
  prefix: string
  /** The `<template>` AST of a Vue file. */
  template?: RootNode
  /** The scripts: a `.ts` / `.js` file, or the `<script>` blocks of a Vue file. */
  scripts: Node[]
  /** The styles: a CSS file, or the `<style>` blocks of a Vue file, with their offset. */
  styles: { content: string, offset: number }[]
  s: MagicString
  /** Edits made, by section. */
  changes: Map<string, number>
  /** Sections whose note applies to the app, though this file changed nothing for them. */
  notes: Set<string>
  reports: Report[]
  /** Object properties removed so far, so the next migration sees what's left. */
  removed: WeakSet<Node>
  /** Object properties written over, like `theme` with `tailwindPrefix`. */
  replaced: WeakSet<Node>
  /** Values of removed or replaced properties: nothing is written into them. */
  dead: WeakSet<Node>
  /** Objects with removed properties, and the properties to write into them, see `finishObjects`. */
  objects: Map<Node, { before?: Node, text: string[] }[]>
  /** Settings that move to another file, see `Carry`. */
  carry: Carry[]
  /** Carried settings no file takes, by `carryKey`: they stay where they are, with this report. */
  stay?: Map<string, string>
  /** A file of the app declares `--font-display`: it was migrated already. */
  fontDisplay?: boolean
  /** A file of the app declares `--font-heading`. */
  fontHeading?: boolean
}

const SCRIPT = /\.[cm]?[jt]sx?$/
export const STYLE = /\.(?:css|scss|sass|less|styl|pcss|postcss)$/

/** Parses a file. Throws on a syntax error. */
export function createContext(code: string, filename: string, prefix: string): Context {
  const ctx: Context = { filename, code, prefix, scripts: [], styles: [], s: new MagicString(code), changes: new Map(), notes: new Set(), reports: [], removed: new WeakSet(), replaced: new WeakSet(), dead: new WeakSet(), objects: new Map(), carry: [] }

  if (filename.endsWith('.vue')) {
    const { descriptor, errors } = parseSFC(code, { filename })
    if (errors.length) throw errors[0]
    const lang = descriptor.template?.lang
    if (lang && lang !== 'html') throw new Error(`\`<template lang="${lang}">\` isn't supported, migrate this file by hand`)
    ctx.template = descriptor.template?.ast ?? undefined
    for (const block of [descriptor.script, descriptor.scriptSetup]) {
      if (block) ctx.scripts.push(parseScript(block.content, block.loc.start.offset, block.lang ?? 'js'))
    }
    for (const block of descriptor.styles) {
      ctx.styles.push({ content: block.content, offset: block.loc.start.offset })
    }
  } else if (SCRIPT.test(filename)) {
    ctx.scripts.push(parseScript(code, 0, filename.split('.').pop()!))
  } else if (STYLE.test(filename)) {
    ctx.styles.push({ content: code, offset: 0 })
  }

  return ctx
}

function parseScript(content: string, offset: number, lang: string): Node {
  // As Vue's `compileScript` parses them, decorators included
  const plugins: ('typescript' | 'jsx' | 'decorators-legacy')[] = /^[cm]?ts/.test(lang) ? ['typescript', 'decorators-legacy'] : []
  if (lang.endsWith('x') || !plugins.length) plugins.push('jsx')
  return shift(babelParse(content, { sourceType: 'module', plugins }).program, offset)
}

/** Parses a template expression, as written in the file at `offset`. */
export function parseExpression(content: string, offset: number): Node | undefined {
  try {
    const program = babelParse(`(${content})`, { plugins: ['typescript'] }).program
    const statement = program.body[0]
    return statement?.type === 'ExpressionStatement' ? shift(statement.expression, offset - 1) : undefined
  } catch {
    return undefined
  }
}

const SKIP = new Set(['loc', 'start', 'end', 'extra', 'range', 'leadingComments', 'trailingComments', 'innerComments'])

function shift(node: Node, offset: number): Node {
  walk(node, (child) => {
    child.start += offset
    child.end += offset
  })
  return node
}

/** Calls `enter` on every Babel node under `node`, itself included. */
export function walk(node: Node, enter: (node: Node, parent?: Node) => void, parent?: Node) {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const item of node) walk(item, enter, parent)
    return
  }
  if (typeof node.type !== 'string') return
  enter(node, parent)
  for (const key of Object.keys(node)) {
    if (!SKIP.has(key)) walk(node[key], enter, node)
  }
}

/** The scripts of a file and the expressions of its template, to walk for calls and references. */
export function expressions(ctx: Context): Node[] {
  const out: Node[] = [...ctx.scripts]
  const visit = (nodes: TemplateChildNode[]) => {
    for (const node of nodes) {
      if (node.type === 1) {
        for (const prop of node.props) {
          if (prop.type !== 7) continue
          // A listener can hold statements: `@click="close(); open()"`
          const expression = expressionOf(prop) ?? (prop.name === 'on' ? statementsOf(prop) : undefined)
          if (expression) out.push(expression)
        }
      } else if (node.type === 5 && node.content.type === 4) {
        const expression = node.content.loc.source === node.content.content ? parseExpression(node.content.content, node.content.loc.start.offset) : undefined
        if (expression) out.push(expression)
      }
      if ('children' in node && Array.isArray(node.children)) visit(node.children as TemplateChildNode[])
    }
  }
  if (ctx.template) visit(ctx.template.children)
  return out
}

/** The statements of a listener, as written in the file. */
function statementsOf(prop: DirectiveNode): Node | undefined {
  const exp = prop.exp
  if (exp?.type !== 4 || !exp.content.trim() || exp.loc.source !== exp.content) return
  try {
    return shift(babelParse(exp.content, { plugins: ['typescript'] }).program, exp.loc.start.offset)
  } catch {
    return undefined
  }
}

/** Calls `enter` on every element of a template, with its parent. */
export function walkElements(root: RootNode, enter: (element: ElementNode) => void) {
  const visit = (nodes: TemplateChildNode[]) => {
    for (const node of nodes) {
      if (node.type === 1) {
        enter(node)
        visit(node.children)
      } else if ('children' in node && Array.isArray(node.children)) {
        visit(node.children as TemplateChildNode[])
      }
    }
  }
  visit(root.children)
}

export function record(ctx: Context, section: string, count = 1) {
  if (count) ctx.changes.set(section, (ctx.changes.get(section) ?? 0) + count)
}

export function report(ctx: Context, section: string, offset: number, message: string) {
  ctx.reports.push(reportIn(ctx.code, section, offset, message))
}

/** A report at `offset` in `code`. */
export function reportIn(code: string, section: string, offset: number, message: string): Report {
  const before = code.slice(0, offset)
  const lineStart = before.lastIndexOf('\n') + 1
  const lineEnd = code.indexOf('\n', offset)
  return {
    section,
    message,
    line: before.split('\n').length,
    column: offset - lineStart + 1,
    snippet: code.slice(lineStart, lineEnd === -1 ? undefined : lineEnd).trim()
  }
}

/** Moves reports to where their code is after the edits, so they give the lines of the file as written. */
export function followEdits(reports: Report[], s: MagicString) {
  if (!reports.length || !s.hasChanged()) return
  const lines = s.toString().split('\n')
  const segments = s.generateDecodedMap({ hires: true }).mappings.flatMap((mapped, index) => mapped.map(([column, , fromLine, fromColumn]) => ({ line: index + 1, column: column + 1, fromLine: fromLine! + 1, fromColumn: fromColumn! + 1 })))
  for (const report of reports) {
    // Code that was removed has no place of its own: the closest one before it
    let closest: typeof segments[number] | undefined
    for (const segment of segments) {
      if (segment.fromLine > report.line || (segment.fromLine === report.line && segment.fromColumn > report.column)) continue
      if (!closest || segment.fromLine > closest.fromLine || (segment.fromLine === closest.fromLine && segment.fromColumn > closest.fromColumn)) closest = segment
    }
    if (!closest) continue
    const kept = closest.fromLine === report.line && closest.fromColumn === report.column
    Object.assign(report, { line: closest.line, column: closest.column, ...(kept && { snippet: lines[closest.line - 1]!.trim() }) })
  }
}

/** The component an element or identifier names, without its prefix: `UHeader`, `u-header` and `LazyUHeader` give `Header`. */
export function componentName(tag: string, prefix: string): string | undefined {
  const name = tag.replace(/^Lazy(?=[A-Z])|^lazy-/, '')
  if (name.startsWith(prefix) && /^[A-Z]/.test(name.slice(prefix.length))) {
    return name.slice(prefix.length)
  }
  // `NuxtUi` is `nuxt-ui-` in kebab-case tags, as Vue resolves them
  const kebab = `${kebabCase(prefix)}-`
  if (name.startsWith(kebab)) {
    return pascalCase(name.slice(kebab.length))
  }
}

/** The prop an attribute sets, camelCased: `toggle-side` and `:toggleSide` give `toggleSide`. */
export function propName(prop: AttributeNode | DirectiveNode): string | undefined {
  if (prop.type === 6) return camelCase(prop.name)
  if (prop.name === 'bind' && prop.arg?.type === 4 && prop.arg.isStatic) return camelCase(prop.arg.content)
}

/** The range of an attribute's name: `direction` in `direction="left"` and in `:direction="x"`. */
export function nameRange(prop: AttributeNode | DirectiveNode): [number, number] | undefined {
  if (prop.type === 6) return [prop.nameLoc.start.offset, prop.nameLoc.end.offset]
  if (prop.arg) return [prop.arg.loc.start.offset, prop.arg.loc.end.offset]
}

/** The text of a static attribute, without its quotes, and its range. */
export function attributeValue(prop: AttributeNode): { value: string, start: number, end: number } | undefined {
  if (!prop.value) return
  const { source, start, end } = prop.value.loc
  const quoted = /^["']/.test(source) ? 1 : 0
  return { value: prop.value.content, start: start.offset + quoted, end: end.offset - quoted }
}

/** A directive's expression, parsed. Undefined when it can't be edited in place: HTML entities shift the offsets. */
export function expressionOf(prop: DirectiveNode): Node | undefined {
  const exp = prop.exp
  if (exp?.type !== 4 || !exp.content.trim() || exp.loc.source !== exp.content) return
  return parseExpression(exp.content, exp.loc.start.offset)
}

export function isString(node: Node): boolean {
  return node?.type === 'StringLiteral'
}

export function isObject(node: Node): boolean {
  return node?.type === 'ObjectExpression'
}

/** Sets a string literal, keeping its quotes. */
export function setString(ctx: Context, node: Node, value: string) {
  ctx.s.overwrite(node.start + 1, node.end - 1, value)
}

/** The key of an object property, `left` for both `left:` and `'left':`. */
export function keyName(property: Node): string | undefined {
  if (property?.type !== 'ObjectProperty' || property.computed) return
  if (property.key.type === 'Identifier') return property.key.name
  if (isString(property.key)) return property.key.value
}

/** The properties of an object literal, by key. Spreads and computed keys are left out. */
export function properties(object: Node): [string, Node][] {
  if (!isObject(object)) return []
  return object.properties
    .map((property: Node) => [keyName(property), property])
    .filter(([key]: [string | undefined]) => key !== undefined)
}

/** The members of an object literal whose keys can't be read: spreads and computed keys. */
export function opaqueMembers(object: Node): Node[] {
  if (!isObject(object)) return []
  return object.properties.filter((member: Node) => member.type === 'SpreadElement' || member.computed)
}

/** The value of a property of an object literal. */
export function property(object: Node, key: string): Node | undefined {
  return properties(object).find(([name]) => name === key)?.[1]?.value
}

/** Renames the keys of an object literal. */
export function renameKeys(ctx: Context, object: Node, map: ValueMap, collide?: (property: Node, key: string, to: string) => void): number {
  const entries = properties(object)
  // A key whose new name another key keeps, or takes first, stays: `{ root, base }` with `base` to `root`
  const kept = new Set<string>()
  for (let changed = true; changed;) {
    changed = false
    const taken = new Set(entries.filter(([key]) => !map[key] || kept.has(key)).map(([key]) => key))
    for (const [key] of entries) {
      const to = map[key]
      if (!to || kept.has(key)) continue
      if (taken.has(to)) {
        kept.add(key)
        changed = true
      } else {
        taken.add(to)
      }
    }
  }
  let count = 0
  for (const [key, prop] of entries) {
    const to = map[key]
    if (!to) continue
    if (kept.has(key)) {
      collide?.(prop, key, to)
      continue
    }
    if (prop.shorthand) {
      // `{ left }` reads a variable named `left`: `{ start: left }`
      ctx.s.appendLeft(prop.key.start, `${to}: `)
    } else if (prop.key.type === 'Identifier') {
      ctx.s.overwrite(prop.key.start, prop.key.end, /^[a-z_$][\w$]*$/i.test(to) ? to : `'${to}'`)
    } else {
      setString(ctx, prop.key, to)
    }
    count++
  }
  return count
}

/**
 * Maps the string literals an expression can evaluate to: a literal, the branches
 * of a ternary, the sides of `||` / `??`, or the items of an array.
 *
 * Returns the number of literals changed, and whether part of the value can't be read.
 */
export function mapValue(ctx: Context, node: Node, map: ValueMap): { count: number, dynamic: boolean } {
  if (isString(node)) {
    const to = map[node.value]
    if (!to) return { count: 0, dynamic: false }
    setString(ctx, node, to)
    return { count: 1, dynamic: false }
  }
  if (node?.type === 'TSAsExpression' || node?.type === 'TSSatisfiesExpression' || node?.type === 'ParenthesizedExpression') {
    return mapValue(ctx, node.expression, map)
  }
  if (node?.type === 'ConditionalExpression') {
    return merge(mapValue(ctx, node.consequent, map), mapValue(ctx, node.alternate, map))
  }
  if (node?.type === 'LogicalExpression') {
    return merge(mapValue(ctx, node.left, map), mapValue(ctx, node.right, map))
  }
  if (node?.type === 'ArrayExpression') {
    return node.elements.map((element: Node) => mapValue(ctx, element, map)).reduce(merge, { count: 0, dynamic: false })
  }
  if (node?.type === 'TemplateLiteral' && !node.expressions.length) {
    const to = map[node.quasis[0].value.cooked]
    if (!to) return { count: 0, dynamic: false }
    setString(ctx, node, to)
    return { count: 1, dynamic: false }
  }
  return { count: 0, dynamic: true }
}

function merge(a: { count: number, dynamic: boolean }, b: { count: number, dynamic: boolean }) {
  return { count: a.count + b.count, dynamic: a.dynamic || b.dynamic }
}

/** Every string an expression holds, however deep: literals and the static parts of template literals. */
export function stringsIn(node: Node): string[] {
  const out: string[] = []
  walk(node, (child) => {
    if (isString(child)) out.push(child.value)
    else if (child.type === 'TemplateElement') out.push(child.value.cooked ?? child.value.raw)
  })
  return out
}

/**
 * The `ui` objects of a script, keyed by component: `defineAppConfig({ ui })`,
 * `app.use(ui, { ui })` and, from v4 Vue apps, the Vite plugin's `ui({ ui })`.
 *
 * Any `ui: { ... }` property is taken. Its keys are then matched against the
 * components a migration knows, so an unrelated `ui` object passes through.
 */
export function configObjects(ctx: Context): Node[] {
  const objects: Node[] = []
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (keyName(node) === 'ui' && isObject(node.value)) objects.push(node.value)
    })
  }
  return objects
}

/** The stylesheets of a file declare this custom property, outside comments and strings. */
export function declares(ctx: Context, property: string): boolean {
  const pattern = new RegExp(`(?<![\\w-])${property}\\s*:`)
  return ctx.styles.some(({ content }) => pattern.test(maskCss(content)))
}

/** A stylesheet with its comments and the inside of its strings blanked out, offsets and quotes kept. */
export function maskCss(code: string): string {
  let out = ''
  for (let index = 0; index < code.length;) {
    const char = code[index]!
    if (char === '/' && code[index + 1] === '*') {
      const end = code.indexOf('*/', index + 2)
      const stop = end < 0 ? code.length : end + 2
      out += code.slice(index, stop).replace(/[^\n]/g, ' ')
      index = stop
    } else if (char === '\\') {
      // An escape outside a string, like `.x\"` or `.x\}`, opens and closes nothing
      out += code.slice(index, index + 2).replace(/[^\n]/g, ' ')
      index += 2
    } else if (char === '"' || char === '\'') {
      let end = index + 1
      while (end < code.length && code[end] !== char && code[end] !== '\n') end += code[end] === '\\' ? 2 : 1
      end = Math.min(end, code.length)
      out += char + code.slice(index + 1, end).replace(/[^\n]/g, ' ') + (code[end] === char ? char : '')
      index = code[end] === char ? end + 1 : end
    } else {
      out += char
      index++
    }
  }
  return out
}
