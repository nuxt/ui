import type { Context, Node } from './ast'

/** The import declarations of a file from `source`. */
export function importsFrom(ctx: Context, source: string | RegExp): Node[] {
  const out: Node[] = []
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ImportDeclaration') continue
      const from = statement.source.value
      if (typeof source === 'string' ? from === source : source.test(from)) out.push(statement)
    }
  }
  return out
}

/** The name a specifier imports: `a` in `{ a as b }`. */
export function importedName(specifier: Node): string | undefined {
  if (specifier.type === 'ImportSpecifier') return specifier.imported.name ?? specifier.imported.value
}

function specifierText(specifier: Node, rename: Record<string, string>): string {
  const imported = importedName(specifier)!
  const name = rename[imported] ?? imported
  const local = specifier.local.name
  return `${specifier.importKind === 'type' ? 'type ' : ''}${name}${local !== name ? ` as ${local}` : ''}`
}

/**
 * Moves the named specifiers `pick` selects to an import from `to`, or drops
 * them when `to` is undefined. `rename` renames what they import, keeping
 * their local name: `TVConfig` becomes `TVMergeConfig as TVConfig`.
 */
export function moveSpecifiers(ctx: Context, statement: Node, pick: (specifier: Node) => boolean, to: string | undefined, rename: Record<string, string> = {}): number {
  const moved = statement.specifiers.filter((specifier: Node) => specifier.type === 'ImportSpecifier' && pick(specifier))
  if (!moved.length) return 0
  const kept = statement.specifiers.filter((specifier: Node) => !moved.includes(specifier))
  const source = ctx.code.slice(statement.start, statement.end)
  const quote = source.includes('"') && !source.includes('\'') ? '"' : '\''
  const semi = source.trimEnd().endsWith(';') ? ';' : ''
  const kind = statement.importKind === 'type' ? 'type ' : ''

  const lines: string[] = []
  if (kept.length) {
    const named = kept.filter((specifier: Node) => specifier.type === 'ImportSpecifier')
    const other = kept.filter((specifier: Node) => specifier.type !== 'ImportSpecifier').map((specifier: Node) => ctx.code.slice(specifier.start, specifier.end))
    const parts = [...other, ...(named.length ? [`{ ${named.map((specifier: Node) => specifierText(specifier, {})).join(', ')} }`] : [])]
    lines.push(`import ${kind}${parts.join(', ')} from ${quote}${statement.source.value}${quote}${semi}`)
  }
  if (to) {
    lines.push(`import ${kind}{ ${moved.map((specifier: Node) => specifierText(specifier, rename)).join(', ')} } from ${quote}${to}${quote}${semi}`)
  }
  if (lines.length) {
    ctx.s.overwrite(statement.start, statement.end, lines.join('\n'))
  } else {
    let end = statement.end
    if (ctx.code[end] === '\n') end++
    ctx.s.remove(statement.start, end)
  }
  return moved.length
}
