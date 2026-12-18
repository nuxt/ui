import type { Context, Node } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'
import { localNames, namespaceMember } from '../imports'

const SECTION = 'useresizable-composable'

const MESSAGE = '`useResizable` is removed: resize a Sidebar with its `resizable` prop and `v-model:width`, or panels with a Splitter'

type ResizableSource = 'nuxt-ui' | 'own' | undefined

/**
 * Where each `useResizable` binding comes from, with the range it's visible in:
 * imported from Nuxt UI, the project's own (imported from elsewhere, declared
 * or a parameter), or none for an auto-import.
 */
function resizableBindings(ctx: Context): { start: number, end: number, source: ResizableSource }[] {
  const bindings: { start: number, end: number, source: ResizableSource }[] = []
  const visit = (node: Node, scope: Node) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach(child => visit(child, scope))
    if (typeof node.type !== 'string') return
    const named = (id: Node) => id?.type === 'Identifier' && id.name === 'useResizable'
    if (node.type === 'ImportDeclaration' && node.specifiers.some((specifier: Node) => specifier.local.name === 'useResizable')) {
      bindings.push({ start: scope.start, end: scope.end, source: /^(?:@nuxt\/ui(?:\/|$)|#imports$)/.test(node.source.value) ? 'nuxt-ui' : 'own' })
    } else if ((node.type === 'FunctionDeclaration' && named(node.id)) || (node.type === 'VariableDeclarator' && named(node.id))) {
      bindings.push({ start: scope.start, end: scope.end, source: 'own' })
    }
    const isFunction = /Function|ArrowFunction|ObjectMethod|ClassMethod/.test(node.type)
    if (isFunction && node.params?.some((param: Node) => named(param) || named(param.left))) {
      bindings.push({ start: node.start, end: node.end, source: 'own' })
    }
    const inner = node.type === 'BlockStatement' || node.type === 'Program' || isFunction ? node : scope
    for (const key of Object.keys(node)) {
      if (!['loc', 'start', 'end', 'extra', 'leadingComments', 'trailingComments', 'innerComments'].includes(key)) visit(node[key], inner)
    }
  }
  for (const script of ctx.scripts) visit(script, script)
  return bindings
}

/** The binding a call at `offset` reads: the innermost one around it. */
function resizableSource(bindings: { start: number, end: number, source: ResizableSource }[], offset: number): ResizableSource {
  let best: { start: number, end: number, source: ResizableSource } | undefined
  for (const binding of bindings) {
    if (binding.start <= offset && offset < binding.end && (!best || binding.end - binding.start < best.end - best.start)) best = binding
  }
  return best?.source
}

/** `useResizable` is removed. Nuxt UI's calls are reported, a project's own `useResizable` is left alone. */
function run(ctx: Context) {
  const source = /^(?:@nuxt\/ui(?:\/|$)|#imports$)/
  const { named, namespaces } = localNames(ctx, source, ['useResizable'])
  let bindings: ReturnType<typeof resizableBindings> | undefined
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' && node.type !== 'OptionalCallExpression') return
      const callee = node.callee
      const ours = callee.type === 'Identifier'
        ? callee.name === 'useResizable' ? resizableSource(bindings ??= resizableBindings(ctx), node.start) !== 'own' : named.has(callee.name)
        : namespaceMember(callee, namespaces) === 'useResizable'
      if (ours) report(ctx, SECTION, node.start, MESSAGE)
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
