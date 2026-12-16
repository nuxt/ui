import type { Context, Node, Report } from './ast'
import { isObject, properties, reportIn, walk } from './ast'

/**
 * A setting that moves to another file: a color from `app.config.ts` to the
 * stylesheet that imports `@nuxt/ui`, a `theme` option from `nuxt.config.ts`
 * to `app.config.ts`, a Vite plugin `ui` key to the Vue plugin in `main.ts`.
 */
export interface Carry {
  section: string
  to: 'stylesheet' | 'app-config' | 'vue-plugin'
  /** The color name, or the key under `ui`. */
  key: string
  /** The palette, or the value's source. */
  value: string
  /** Where it was written, to report it there when no file takes it. */
  filename: string
  offset: number
  /** Where `offset` is, set once the file is migrated: its lines can move in between. */
  at?: Report
}

export const addColor = (key: string, value: string) => `Add \`${key}: ${value};\` to \`@plugin "@nuxt/ui/colors"\` in the stylesheet that imports \`@nuxt/ui\``

export function carryKey(carry: Carry): string {
  return `${carry.section}:${carry.key}:${carry.offset}`
}

/** The first variable a value reads, which would be unbound in another file. */
function freeName(value: Node): string | undefined {
  let name: string | undefined
  walk(value, (node, parent) => {
    if (name || node.type !== 'Identifier' || node.name === 'undefined') return
    if (parent && !parent.computed && (parent.type === 'ObjectProperty' || parent.type === 'ObjectMethod') && parent.key === node && !parent.shorthand) return
    if (parent && !parent.computed && (parent.type === 'MemberExpression' || parent.type === 'OptionalMemberExpression') && parent.property === node) return
    name = node.name
  })
  return name
}

/**
 * Carries a setting out of its file. Returns `false` when no file takes it
 * (see `migrateFiles`), or when its value reads a variable of this file:
 * it's reported and must stay where it is.
 */
export function carryOut(ctx: Context, carry: Carry, value?: Node): boolean {
  const name = value && freeName(value)
  if (name) {
    ctx.reports.push(reportIn(ctx.code, carry.section, carry.offset, `Move this to \`ui.${carry.key}\` by hand, with \`${name}\` it reads`))
    return false
  }
  const message = ctx.stay?.get(carryKey(carry))
  if (message === undefined) {
    ctx.carry.push(carry)
    return true
  }
  ctx.reports.push(reportIn(ctx.code, carry.section, carry.offset, message))
  return false
}

/** `nuxt.config.ts` and layer configs. */
const NUXT_CONFIG = /(?:^|[/\\])nuxt\.config\.[cm]?[jt]s$/
/** `app.config.ts`, in `app/` or at the root. */
export const APP_CONFIG = /(?:^|[/\\])app\.config\.[cm]?[jt]s$/

/** The local names a script imports from `source`: its default import, or `name` when given. */
export function importedNames(ctx: Context, source: string | RegExp, name?: string): Set<string> {
  const names = new Set<string>()
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ImportDeclaration') continue
      const from = statement.source.value
      if (typeof source === 'string' ? from !== source : !source.test(from)) continue
      for (const specifier of statement.specifiers) {
        if (name ? specifier.type === 'ImportSpecifier' && (specifier.imported.name ?? specifier.imported.value) === name : specifier.type === 'ImportDefaultSpecifier') {
          names.add(specifier.local.name)
        }
      }
    }
  }
  return names
}

/** The object `export default` hands to `define*Config({ ... })` or exports as is. */
export function exportedConfig(ctx: Context, define: string): Node | undefined {
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ExportDefaultDeclaration') continue
      let node = statement.declaration
      while (node?.type === 'TSAsExpression' || node?.type === 'TSSatisfiesExpression') node = node.expression
      if (node?.type === 'CallExpression' && node.callee.type === 'Identifier' && node.callee.name === define) node = node.arguments[0]
      if (isObject(node)) return node
    }
  }
}

/**
 * The module options of a file: `ui` in `defineNuxtConfig({ ui })`, and the
 * argument of the Vite plugin `ui({ ... })` imported from `@nuxt/ui/vite`.
 */
export function moduleOptions(ctx: Context): { object: Node, vite: boolean }[] {
  const out: { object: Node, vite: boolean }[] = []
  const ui = nuxtUiOption(ctx)
  if (isObject(ui)) out.push({ object: ui, vite: false })
  for (const call of pluginCalls(ctx)) {
    if (isObject(call.arguments[0])) out.push({ object: call.arguments[0], vite: true })
  }
  return out
}

/** Module options given by a value the codemod can't read: `ui: shared` in `nuxt.config`, `ui(options)` in `vite.config`. */
export function opaqueModuleOptions(ctx: Context): boolean {
  const ui = nuxtUiOption(ctx)
  if (ui && !isObject(ui)) return true
  return pluginCalls(ctx).some(call => call.arguments[0] && !isObject(call.arguments[0]))
}

/**
 * The config registers the module: `'@nuxt/ui'` in the `modules` of `nuxt.config`, or a call of its Vite plugin.
 * `undefined` when `modules` is held in a variable or spreads one, which may hold it.
 */
export function registersModule(ctx: Context): boolean | undefined {
  if (pluginCalls(ctx).length) return true
  if (!NUXT_CONFIG.test(ctx.filename)) return false
  const modules = properties(exportedConfig(ctx, 'defineNuxtConfig')).find(([key]) => key === 'modules')?.[1]?.value
  if (!modules) return false
  if (modules.type !== 'ArrayExpression') return undefined
  let unknown = false
  for (const element of modules.elements) {
    const name = element?.type === 'ArrayExpression' ? element.elements[0] : element
    if (name?.type === 'StringLiteral' && name.value === '@nuxt/ui') return true
    if (name?.type === 'SpreadElement' || name?.type === 'Identifier' || name?.type === 'CallExpression') unknown = true
  }
  return unknown ? undefined : false
}

/** The value of `ui` in `defineNuxtConfig({ ui })`. */
function nuxtUiOption(ctx: Context): Node | undefined {
  if (!NUXT_CONFIG.test(ctx.filename)) return
  return properties(exportedConfig(ctx, 'defineNuxtConfig')).find(([key]) => key === 'ui')?.[1]?.value
}

/** The calls of the Vite plugin: `ui()` from `@nuxt/ui/vite`, and `NuxtUIPlugin.vite()` from `@nuxt/ui/unplugin`. */
function pluginCalls(ctx: Context): Node[] {
  const calls: Node[] = []
  const plugins = importedNames(ctx, /^@nuxt\/ui\/(?:vite|unplugin)$/)
  const unplugin = importedNames(ctx, '@nuxt/ui/unplugin', 'NuxtUIPlugin')
  if (!plugins.size && !unplugin.size) return calls
  const names = new Set([...plugins, ...unplugin])
  for (const script of ctx.scripts) {
    // Functions that declare one of the names again: calls inside them aren't the plugin's
    const shadowed: [number, number][] = []
    walk(script, (node) => {
      if (!FUNCTION.has(node.type)) return
      const declared: string[] = []
      walk(node.params, (param) => {
        if (param.type === 'Identifier') declared.push(param.name)
      })
      walk(node.body, (child) => {
        if (child.type === 'VariableDeclarator' || child.type === 'FunctionDeclaration') {
          walk(child.id, (id) => {
            if (id.type === 'Identifier') declared.push(id.name)
          })
        }
      })
      if (declared.some(name => names.has(name))) shadowed.push([node.start, node.end])
    })
    walk(script, (node) => {
      if (node.type !== 'CallExpression' || shadowed.some(([start, end]) => node.start > start && node.end <= end)) return
      const callee = node.callee
      if ((callee.type === 'Identifier' && plugins.has(callee.name))
        || (callee.type === 'MemberExpression' && callee.object.type === 'Identifier' && (plugins.has(callee.object.name) || unplugin.has(callee.object.name)))) {
        calls.push(node)
      }
    })
  }
  return calls
}

const FUNCTION = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression', 'ObjectMethod', 'ClassMethod'])

/** The property of an object literal, by key. */
export function propertyNode(object: Node, key: string): Node | undefined {
  return properties(object).find(([name]) => name === key)?.[1]
}

/** The properties of an object literal still in the file, after the removals of earlier migrations. */
export function remaining(ctx: Context, object: Node): Node[] {
  return object.properties.filter((member: Node) => !ctx.removed.has(member))
}

function lineStart(code: string, offset: number): number {
  return code.lastIndexOf('\n', offset - 1) + 1
}

/** The indentation of the line `offset` is on. */
export function indentAt(code: string, offset: number): string {
  return /^[ \t]*/.exec(code.slice(lineStart(code, offset)))![0]
}

/** The indentation unit of a file, two spaces by default. */
function indentUnit(code: string): string {
  return /^(\t| {2,4})\S/m.exec(code)?.[1] ?? '  '
}

/** The source of a node, its lines after the first indented for `indent` instead of where it was. */
export function sourceAt(ctx: Context, node: Node, indent: string): string {
  const from = indentAt(ctx.code, node.start)
  // With the edits earlier migrations made inside it, unless one wrote over its bounds
  let source = ctx.code.slice(node.start, node.end)
  try {
    source = ctx.s.slice(node.start, node.end)
  } catch {
    // The original text, then
  }
  return source.split('\n').map((line, index) => index && line.startsWith(from) ? indent + line.slice(from.length) : line).join('\n')
}

/** Reindents a value written at no indentation, its lines after the first. */
export function indentValue(value: string, indent: string): string {
  return value.split('\n').map((line, index) => index && line ? indent + line : line).join('\n')
}

function cut(ctx: Context, start: number, end: number) {
  // `contentOnly` keeps what was written at the start of the range
  if (end > start) ctx.s.overwrite(start, end, '', { contentOnly: true })
}

const TRIVIA = /\s+|\/\*[\s\S]*?\*\/|\/\/[^\n]*/y

/** The offset of the comma after a property, past spaces, line breaks and comments, or -1. */
function commaAfter(code: string, property: Node): number {
  let at = property.end
  for (;;) {
    TRIVIA.lastIndex = at
    const match = TRIVIA.exec(code)
    if (!match) break
    at += match[0].length
  }
  return code[at] === ',' ? at : -1
}

function touch(ctx: Context, object: Node) {
  if (!ctx.objects.has(object)) ctx.objects.set(object, [])
  return ctx.objects.get(object)!
}

/**
 * Removes a property of an object literal: its whole lines when it has them
 * to itself, with its comma either way. The comma before it is settled by
 * `finishObjects`, once every migration has run.
 */
export function removeProperty(ctx: Context, object: Node, property: Node) {
  const { code } = ctx
  if (ctx.removed.has(property) || !object.properties.includes(property)) return
  ctx.removed.add(property)
  ctx.dead.add(property.value)
  touch(ctx, object)

  const comma = commaAfter(code, property)
  let end = comma === -1 ? property.end : comma + 1
  const start = lineStart(code, property.start)
  const newline = code.indexOf('\n', end)
  const ownLines = !code.slice(start, property.start).trim() && !code.slice(end, newline === -1 ? undefined : newline).trim()

  if (ownLines) {
    cut(ctx, start, newline === -1 ? code.length : newline + 1)
  } else {
    while (comma !== -1 && (code[end] === ' ' || code[end] === '\t')) end++
    cut(ctx, property.start, end)
  }
}

/** Replaces a property with other properties, like `theme: { prefix }` with `tailwindPrefix`. */
export function replaceProperty(ctx: Context, property: Node, text: string) {
  ctx.s.overwrite(property.start, property.end, text, { contentOnly: true })
  ctx.replaced.add(property)
  ctx.dead.add(property.value)
}

/** Writes properties before `property` in its object, or at its end once `property` is removed. Each is `key: value`, its value written at no indentation. */
export function insertBefore(ctx: Context, object: Node, property: Node, text: string[]) {
  touch(ctx, object).push({ before: property, text })
}

/** Writes properties at the end of an object literal. */
export function appendProperties(ctx: Context, object: Node, text: string[]) {
  touch(ctx, object).push({ text })
}

/**
 * Settles the objects migrations changed: writes what they insert, and drops
 * the comma left after the new last property when the object had no trailing
 * comma.
 */
export function finishObjects(ctx: Context) {
  const { code, s } = ctx
  for (const [object, inserts] of ctx.objects) {
    if (ctx.dead.has(object)) continue
    const left = remaining(ctx, object)
    const all: Node[] = object.properties
    const multiline = code.slice(object.start, object.end).includes('\n')
    const trailing = all.length > 0 && commaAfter(code, all[all.length - 1]) !== -1

    const appended: string[] = []
    for (const { before, text } of inserts) {
      if (!before || !left.includes(before)) {
        appended.push(...text)
      } else if (multiline && !code.slice(lineStart(code, before.start), before.start).trim()) {
        const indent = indentAt(code, before.start)
        s.prependRight(lineStart(code, before.start), text.map(line => `${indent}${indentValue(line, indent)},\n`).join(''))
      } else {
        s.prependRight(before.start, text.map(line => `${line}, `).join(''))
      }
    }

    if (!left.length) {
      if (!appended.length) {
        // An emptied object reads `{}`, a multiline one keeps its lines when they hold comments
        if (all.length && (!multiline || !between(code, object, all).trim())) s.overwrite(object.start, object.end, '{}')
        continue
      }
      const indent = indentAt(code, object.start)
      const inner = indent + indentUnit(code)
      s.overwrite(object.start, object.end, multiline || appended.some(line => line.includes('\n'))
        ? `{\n${appended.map(line => inner + indentValue(line, inner)).join(',\n')}${trailing ? ',' : ''}\n${indent}}`
        : `{ ${appended.join(', ')} }`)
      continue
    }

    const last = left[left.length - 1]
    const next = all[all.indexOf(last) + 1]
    const comma = commaAfter(code, last)
    if (!multiline && next) cut(ctx, last.end, next.start)
    else if (multiline && next && comma !== -1 && (!trailing || appended.length)) cut(ctx, comma, comma + 1)
    if (!appended.length) continue

    if (multiline) {
      const indent = indentAt(code, last.start)
      s.appendLeft(last.end, `,\n${appended.map(line => indent + indentValue(line, indent)).join(',\n')}${trailing && next ? ',' : ''}`)
    } else {
      s.appendLeft(last.end, appended.map(line => `, ${line}`).join(''))
    }
  }
  ctx.objects.clear()
}

/** The text of an object outside its properties and the commas between them: comments, if any. */
function between(code: string, object: Node, properties: Node[]): string {
  let text = ''
  let index = object.start + 1
  for (const property of properties) {
    text += code.slice(index, property.start)
    index = property.end
  }
  return (text + code.slice(index, object.end - 1)).replace(/,/g, '')
}

/** A key as written in an object literal. */
export function keyOf(key: string): string {
  return /^[a-z_$][\w$]*$/i.test(key) ? key : `'${key}'`
}

/** Whether a node is `true` or `false`. */
export function booleanOf(node: Node): boolean | undefined {
  return node?.type === 'BooleanLiteral' ? node.value : undefined
}

/** A property of the module options whose value is an object literal, like `theme` or `experimental`. */
export function objectOption(ctx: Context, options: Node, key: string): { property: Node, object: Node } | undefined {
  const property = propertyNode(options, key)
  if (property && !ctx.removed.has(property) && !ctx.replaced.has(property) && isObject(property.value)) return { property, object: property.value }
}

/** Removes a property of a nested option, and the option itself once nothing is left in it. */
export function removeNested(ctx: Context, options: Node, parent: { property: Node, object: Node }, property: Node) {
  removeProperty(ctx, parent.object, property)
  if (!remaining(ctx, parent.object).length) removeProperty(ctx, options, parent.property)
}
