import type { Context, Node } from '../ast'
import { expressions, record, report, walk } from '../ast'
import type { Migration } from '..'
import { walkComponents } from '../components'
import { importedName, importsFrom, localNames } from '../imports'

const SECTION = 'chat-message-types'

const TYPES = ['ChatMessageProps', 'ChatMessageSlots']
const SOURCE = /^(?:@nuxt\/ui|#ui)(?:\/|$)/

/** The local name of the AI SDK `UIMessage`, if the file imports it. */
function uiMessageName(ctx: Context): string | undefined {
  return [...localNames(ctx, /^ai$/, ['UIMessage']).named.keys()][0]
}

/** Whether the file declares a `name` of its own, type parameters included, or imports something else than the AI SDK `UIMessage` as `name`. */
function takesName(ctx: Context, name: string): boolean {
  let taken = importsFrom(ctx, /./).some(statement => statement.specifiers.some((specifier: Node) => specifier.local.name === name && !(statement.source.value === 'ai' && importedName(specifier) === 'UIMessage')))
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (node.type === 'TSTypeParameter') taken ||= (node.name?.name ?? node.name) === name
      else if (node.type.endsWith('Declaration')) taken ||= node.id?.name === name
    })
  }
  return taken
}

/** `ChatMessageProps` and `ChatMessageSlots` take the message type: `<M, D, T>` becomes `<UIMessage<M, D, T>>`. */
function run(ctx: Context) {
  walkComponents(ctx, (_, component) => {
    if (component === 'ChatMessages') ctx.notes.add(SECTION)
  })

  const { named, namespaces } = localNames(ctx, SOURCE, TYPES)
  if (!named.size && !namespaces.size) return

  const nodes: Node[] = []
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      // `expression` in `interface Props extends ChatMessageProps<M> {}`
      const name = node.type === 'TSTypeReference' ? node.typeName : ['TSExpressionWithTypeArguments', 'TSInterfaceHeritage'].includes(node.type) ? node.expression : undefined
      if (!name || !(node.typeParameters ?? node.typeArguments)?.params.length) return
      const isType = name.type === 'Identifier'
        ? named.has(name.name)
        : name.type === 'TSQualifiedName'
          ? namespaces.has(name.left.name) && TYPES.includes(name.right.name)
          : name.type === 'MemberExpression' && namespaces.has(name.object.name) && TYPES.includes(name.property.name)
      if (isType) nodes.push(node)
    })
  }

  const local = uiMessageName(ctx)
  // Migrated already
  const pending = nodes.filter((node) => {
    const [first, ...rest] = (node.typeParameters ?? node.typeArguments).params
    return !(local && !rest.length && first.type === 'TSTypeReference' && first.typeName.name === local)
  })
  if (!pending.length) return

  if (takesName(ctx, local ?? 'UIMessage')) {
    for (const node of pending) report(ctx, SECTION, node.start, 'This type takes the message type now, wrap its arguments in the `UIMessage` of the AI SDK')
    return
  }

  for (const node of pending) {
    const { params } = node.typeParameters ?? node.typeArguments
    ctx.s.appendRight(params[0].start, `${local ?? 'UIMessage'}<`)
    ctx.s.appendLeft(params.at(-1).end, '>')
  }
  if (!local) {
    const statement = importsFrom(ctx, SOURCE)[0]
    const source = ctx.code.slice(statement.start, statement.end)
    const quote = source.includes('"') ? '"' : '\''
    ctx.s.appendLeft(statement.start, `import type { UIMessage } from ${quote}ai${quote}${source.endsWith(';') ? ';' : ''}\n`)
  }
  record(ctx, SECTION, pending.length)
}

export default {
  section: SECTION,
  run,
  note: 'ChatMessages no longer renders the other fields of a message, like `createdAt` or a `data-*` key, as attributes. `ai` is no longer a peer dependency: keep it in your own dependencies if you use the AI SDK.'
} satisfies Migration
