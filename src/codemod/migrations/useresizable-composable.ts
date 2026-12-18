import type { Context, Node } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'
import { localNames, namespaceMember } from '../imports'

const SECTION = 'useresizable-composable'

const MESSAGE = '`useResizable` is removed: resize a Sidebar with its `resizable` prop and `v-model:width`, or panels with a Splitter'

type Source = 'nuxt-ui' | 'own'
interface Binding { name: string, start: number, end: number, source: Source }

const SOURCE = /^(?:@nuxt\/ui(?:\/|$)|#imports$)/
const SKIP = ['loc', 'start', 'end', 'extra', 'leadingComments', 'trailingComments', 'innerComments']

/** The names a declaration or parameter pattern binds: `a`, `{ a, b: c }`, `[a, ...b]`, `a = 1`. */
function patternNames(node: Node): string[] {
  if (!node) return []
  if (node.type === 'Identifier') return [node.name]
  if (node.type === 'AssignmentPattern') return patternNames(node.left)
  if (node.type === 'RestElement') return patternNames(node.argument)
  if (node.type === 'ArrayPattern') return node.elements.flatMap(patternNames)
  if (node.type === 'ObjectPattern') return node.properties.flatMap((property: Node) => patternNames(property.type === 'RestElement' ? property : property.value))
  if (node.type === 'TSParameterProperty') return patternNames(node.parameter)
  return []
}

/**
 * Every binding of the scripts with the range it's visible in: imported from
 * Nuxt UI, or the project's own (imported from elsewhere, declared or a parameter).
 */
function bindingsOf(ctx: Context): Binding[] {
  const bindings: Binding[] = []
  const visit = (node: Node, scope: Node) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach(child => visit(child, scope))
    if (typeof node.type !== 'string') return
    const isFunction = /Function|ObjectMethod|ClassMethod/.test(node.type)
    // `for (const x of xs)` and `catch (x)` bind inside the statement only
    const inner = ['BlockStatement', 'Program', 'ForStatement', 'ForInStatement', 'ForOfStatement', 'CatchClause'].includes(node.type) || isFunction ? node : scope
    if (node.type === 'ImportDeclaration') {
      for (const specifier of node.specifiers) bindings.push({ name: specifier.local.name, start: scope.start, end: scope.end, source: SOURCE.test(node.source.value) ? 'nuxt-ui' : 'own' })
    } else if (node.type === 'VariableDeclarator') {
      for (const name of patternNames(node.id)) bindings.push({ name, start: scope.start, end: scope.end, source: 'own' })
    } else if (node.type === 'FunctionDeclaration' && node.id) {
      bindings.push({ name: node.id.name, start: scope.start, end: scope.end, source: 'own' })
    } else if (node.type === 'CatchClause') {
      for (const name of patternNames(node.param)) bindings.push({ name, start: node.start, end: node.end, source: 'own' })
    }
    if (isFunction) {
      for (const name of (node.params ?? []).flatMap(patternNames)) bindings.push({ name, start: node.start, end: node.end, source: 'own' })
    }
    for (const key of Object.keys(node)) {
      if (!SKIP.includes(key)) visit(node[key], node.type === 'VariableDeclaration' ? scope : inner)
    }
  }
  for (const script of ctx.scripts) visit(script, script)
  return bindings
}

/** Where `name` read at `offset` comes from: the innermost binding around it, none for an auto-import. */
function sourceAt(bindings: Binding[], name: string, offset: number): Source | undefined {
  let best: Binding | undefined
  for (const binding of bindings) {
    if (binding.name === name && binding.start <= offset && offset < binding.end && (!best || binding.end - binding.start < best.end - best.start)) best = binding
  }
  return best?.source
}

/** `useResizable` is removed. Nuxt UI's calls are reported, a project's own `useResizable` is left alone. */
function run(ctx: Context) {
  const { named, namespaces } = localNames(ctx, SOURCE, ['useResizable'])
  let bindings: Binding[] | undefined
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' && node.type !== 'OptionalCallExpression') return
      const callee = node.callee
      // The local name and whether an unbound one is the auto-import
      const local = callee.type === 'Identifier'
        ? (callee.name === 'useResizable' || named.has(callee.name)) && callee.name
        : namespaceMember(callee, namespaces) === 'useResizable' && callee.object.name
      if (!local) return
      const source = sourceAt(bindings ??= bindingsOf(ctx), local, node.start)
      if (source === 'nuxt-ui' || (!source && local === 'useResizable')) report(ctx, SECTION, node.start, MESSAGE)
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
